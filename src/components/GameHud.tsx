import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Pause,
  Volume2,
  VolumeX,
  Music,
  Flame,
  Users,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  BookOpen,
  Wind,
  KeyRound,
  Flag,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { HudSnapshot, TouchControlMode } from '../game/types';

interface GameHudProps {
  hud: HudSnapshot;
  paused: boolean;
  touchMode: TouchControlMode;
  muted: boolean;
  musicMuted: boolean;
  compactLandscape: boolean;
  fullscreenSupported: boolean;
  isFullscreen: boolean;
  onToggleMute: () => void;
  onToggleMusicMute: () => void;
  onToggleFullscreen: () => void;
  onPause: () => void;
  onVirtualMove: (dir: 'left' | 'right' | 'down', active: boolean) => void;
  onVirtualJump: () => void;
  onVirtualInteract: () => void;
  onVirtualThrow: () => void;
  onVirtualMelee: () => void;
  onVirtualDodge: (dir?: 1 | -1) => void;
  onSetPaceMode: (mode: 'walk' | 'run') => void;
  onDropThrough: () => boolean;
  onGestureTap: (
    clientX: number,
    clientY: number,
    allowGuardSnap: boolean,
    allowSceneThrow: boolean
  ) => 'throw' | 'jump';
  onTogglePace: () => void;
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function detectTouchSupport(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0
  );
}

function VisibilityEyeBadge({
  stealthState,
  alertLevel,
  compact = false,
}: {
  stealthState: HudSnapshot['stealthState'];
  alertLevel: number;
  compact?: boolean;
}) {
  const styles =
    stealthState === 'hidden'
      ? {
          container: 'bg-[#0e2416]/92 border-[#22c55e]/75 text-[#4ade80]',
          stroke: '#4ade80',
          iris: '#22c55e',
          label: 'Oculto',
        }
      : stealthState === 'alert'
        ? {
            container: 'bg-[#2c1a08]/92 border-[#f59e0b]/90 text-[#fbbf24]',
            stroke: '#fbbf24',
            iris: '#f59e0b',
            label: `Alerta ${alertLevel}%`,
          }
        : stealthState === 'detected'
          ? {
              container: 'bg-[#421010]/95 border-[#ef4444] text-[#fca5a5]',
              stroke: '#fca5a5',
              iris: '#ef4444',
              label: 'Detectado',
            }
          : {
              container: 'bg-[#120f0d]/85 border-[#f3ece2]/20 text-[#d4c8b6]',
              stroke: '#d4c8b6',
              iris: '#9b8d7d',
              label: 'Visible',
            };

  return (
    <div
      className={`inline-flex items-center gap-1.5 border rounded-md font-mono tabular-nums transition-colors ${
        compact ? 'px-2 py-1 text-[11px]' : 'px-3 py-1 text-xs'
      } ${styles.container}`}
      aria-label={`Visibilidad: ${styles.label}`}
      title={`Visibilidad: ${styles.label}`}
    >
      <svg
        viewBox="0 0 24 16"
        className={compact ? 'w-4 h-3 shrink-0' : 'w-4.5 h-3.5 shrink-0'}
        aria-hidden="true"
      >
        {stealthState === 'hidden' ? (
          <g>
            {/* Closed eyelid with green shadow slash */}
            <path
              d="M2,8 Q12,13 22,8"
              fill="none"
              stroke={styles.stroke}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <line x1="7" y1="11" x2="6" y2="13.5" stroke={styles.stroke} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="12" y1="11.5" x2="12" y2="14.5" stroke={styles.stroke} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="17" y1="11" x2="18" y2="13.5" stroke={styles.stroke} strokeWidth="1.4" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Open eye contour — wider when detected */}
            <path
              d={
                stealthState === 'detected'
                  ? 'M1.5,8 Q12,0.5 22.5,8 Q12,15.5 1.5,8 Z'
                  : 'M2,8 Q12,2.2 22,8 Q12,13.8 2,8 Z'
              }
              fill="rgba(16, 12, 10, 0.7)"
              stroke={styles.stroke}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="8" r={stealthState === 'detected' ? 3.8 : 3.1} fill={styles.iris} />
            <circle cx="12" cy="8" r="1.4" fill="#120f0d" />
            <circle cx="13.1" cy="6.8" r="0.8" fill="#f3ece2" />
          </g>
        )}
      </svg>
      <span className="font-sans font-semibold whitespace-nowrap">{styles.label}</span>
    </div>
  );
}

export function GameHud({
  hud,
  paused,
  touchMode,
  muted,
  musicMuted,
  compactLandscape,
  fullscreenSupported,
  isFullscreen,
  onToggleMute,
  onToggleMusicMute,
  onToggleFullscreen,
  onPause,
  onVirtualMove,
  onVirtualJump,
  onVirtualInteract,
  onVirtualThrow,
  onVirtualMelee,
  onVirtualDodge,
  onSetPaceMode,
  onDropThrough,
  onGestureTap,
  onTogglePace,
}: GameHudProps) {
  const isFlyer = hud.ammoKind === 'flyer';
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(detectTouchSupport);
  const [activeDir, setActiveDir] = useState<'left' | 'right' | null>(null);
  const [crouchToggled, setCrouchToggled] = useState(false);
  const [stickState, setStickState] = useState<{
    anchorX: number;
    anchorY: number;
    curX: number;
    curY: number;
    mode: 'idle' | 'walk' | 'run' | 'crouch';
  } | null>(null);
  const [tapFeedback, setTapFeedback] = useState<{
    id: number;
    x: number;
    y: number;
    kind: 'jump' | 'throw' | 'dodge';
  } | null>(null);
  const [gestureHintVisible, setGestureHintVisible] = useState(true);

  const dpadRef = useRef<HTMLDivElement | null>(null);
  const dpadPointerId = useRef<number | null>(null);
  const leftPointerId = useRef<number | null>(null);
  const leftAnchor = useRef<{ x: number; y: number } | null>(null);
  const rightPointerRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    swiped: boolean;
  } | null>(null);
  const tapSeqRef = useRef(0);

  const virtualMoveRef = useRef(onVirtualMove);
  virtualMoveRef.current = onVirtualMove;

  useEffect(() => {
    const onTouch = () => setIsTouchDevice(true);
    window.addEventListener('touchstart', onTouch, { passive: true, once: true });
    return () => window.removeEventListener('touchstart', onTouch);
  }, []);

  useEffect(() => {
    if (!isTouchDevice || touchMode !== 'gestures') return;
    const timer = window.setTimeout(() => setGestureHintVisible(false), 7000);
    return () => window.clearTimeout(timer);
  }, [isTouchDevice, touchMode, hud.actId]);

  useEffect(() => {
    if (paused) {
      leftPointerId.current = null;
      leftAnchor.current = null;
      rightPointerRef.current = null;
      setStickState(null);
      setCrouchToggled(false);
      virtualMoveRef.current('left', false);
      virtualMoveRef.current('right', false);
      virtualMoveRef.current('down', false);
    }
  }, [paused]);

  // Reset virtual inputs only when the HUD actually unmounts (e.g., entering dialogue/game-over)
  useEffect(() => {
    return () => {
      virtualMoveRef.current('left', false);
      virtualMoveRef.current('right', false);
      virtualMoveRef.current('down', false);
    };
  }, []);

  const showTapRipple = useCallback((x: number, y: number, kind: 'jump' | 'throw' | 'dodge') => {
    const id = ++tapSeqRef.current;
    setTapFeedback({ id, x, y, kind });
    window.setTimeout(() => {
      setTapFeedback((curr) => (curr && curr.id === id ? null : curr));
    }, 300);
  }, []);

  const applyLeftStickDelta = useCallback(
    (anchorX: number, anchorY: number, clientX: number, clientY: number) => {
      const dx = clientX - anchorX;
      const dy = clientY - anchorY;
      const absX = Math.abs(dx);
      const maxRadius = 68;
      const dist = Math.hypot(dx, dy);
      const clampedX = dist > maxRadius ? anchorX + (dx / dist) * maxRadius : clientX;
      const clampedY = dist > maxRadius ? anchorY + (dy / dist) * maxRadius : clientY;

      const crouchByStick = dy >= 38 && dy > absX * 0.7;
      virtualMoveRef.current('down', crouchByStick || crouchToggled);

      let mode: 'idle' | 'walk' | 'run' | 'crouch' = 'idle';
      if (absX < 12) {
        virtualMoveRef.current('left', false);
        virtualMoveRef.current('right', false);
        if (crouchByStick) mode = 'crouch';
      } else {
        const dir = dx < 0 ? 'left' : 'right';
        virtualMoveRef.current('left', dir === 'left');
        virtualMoveRef.current('right', dir === 'right');
        const nextPace = absX >= 50 ? 'run' : 'walk';
        onSetPaceMode(nextPace);
        mode = crouchByStick ? 'crouch' : nextPace;
      }

      setStickState({
        anchorX,
        anchorY,
        curX: clampedX,
        curY: clampedY,
        mode,
      });
    },
    [crouchToggled, onSetPaceMode]
  );

  const handleGesturePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (paused) return;
    e.preventDefault();
    setGestureHintVisible(false);

    const w = window.innerWidth || 1;
    const isLeftZone = e.clientX < w * 0.45;

    if (isLeftZone && leftPointerId.current === null) {
      leftPointerId.current = e.pointerId;
      leftAnchor.current = { x: e.clientX, y: e.clientY };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
      applyLeftStickDelta(e.clientX, e.clientY, e.clientX, e.clientY);
      return;
    }

    if (!isLeftZone && rightPointerRef.current === null) {
      rightPointerRef.current = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        swiped: false,
      };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }
  };

  const handleGesturePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (leftPointerId.current === e.pointerId && leftAnchor.current) {
      e.preventDefault();
      applyLeftStickDelta(leftAnchor.current.x, leftAnchor.current.y, e.clientX, e.clientY);
      return;
    }

    const rp = rightPointerRef.current;
    if (rp && rp.id === e.pointerId && !rp.swiped) {
      const dx = e.clientX - rp.startX;
      const dy = e.clientY - rp.startY;
      if (Math.hypot(dx, dy) >= 34) {
        rp.swiped = true;
        if (Math.abs(dx) > Math.abs(dy)) {
          onVirtualDodge(dx < 0 ? -1 : 1);
          showTapRipple(e.clientX, e.clientY, 'dodge');
        } else if (dy < 0) {
          if (crouchToggled) {
            setCrouchToggled(false);
            virtualMoveRef.current('down', false);
          }
          onVirtualJump();
          showTapRipple(e.clientX, e.clientY, 'jump');
        } else {
          const dropped = onDropThrough();
          if (!dropped) {
            setCrouchToggled((prev) => {
              const next = !prev;
              virtualMoveRef.current('down', next);
              return next;
            });
          }
        }
      }
    }
  };

  const handleGesturePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (leftPointerId.current === e.pointerId) {
      leftPointerId.current = null;
      leftAnchor.current = null;
      setStickState(null);
      virtualMoveRef.current('left', false);
      virtualMoveRef.current('right', false);
      virtualMoveRef.current('down', crouchToggled);
      return;
    }

    const rp = rightPointerRef.current;
    if (rp && rp.id === e.pointerId) {
      const wasSwiped = rp.swiped;
      rightPointerRef.current = null;
      if (!wasSwiped && !paused) {
        const w = window.innerWidth || 1;
        const h = window.innerHeight || 1;
        // Dedicated corner right-thumb area always jumps cleanly even if a guard walks beneath
        const isJumpCorner = e.clientX >= w * 0.7 && e.clientY >= h * 0.5;
        const allowGuardSnap = !isJumpCorner;
        const allowSceneThrow = !isJumpCorner && e.clientY < h * 0.52;
        if (crouchToggled) {
          // Keep crouch only if actually throwing; uncrouch automatically on jump
        }
        const action = onGestureTap(e.clientX, e.clientY, allowGuardSnap, allowSceneThrow);
        if (action === 'jump' && crouchToggled) {
          setCrouchToggled(false);
          virtualMoveRef.current('down', false);
        }
        showTapRipple(e.clientX, e.clientY, action);
      }
    }
  };

  const applyHorizontalDir = useCallback(
    (next: 'left' | 'right' | null) => {
      setActiveDir((prev) => {
        if (prev === next) return prev;
        virtualMoveRef.current('left', next === 'left');
        virtualMoveRef.current('right', next === 'right');
        return next;
      });
    },
    []
  );

  const resolveDpadDirection = useCallback((clientX: number): 'left' | 'right' | null => {
    const el = dpadRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const relX = clientX - rect.left;
    return relX < rect.width / 2 ? 'left' : 'right';
  }, []);

  const handleDpadPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dpadPointerId.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore environments where pointer capture is unavailable
    }
    applyHorizontalDir(resolveDpadDirection(e.clientX));
  };

  const handleDpadPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dpadPointerId.current !== e.pointerId) return;
    e.preventDefault();
    applyHorizontalDir(resolveDpadDirection(e.clientX));
  };

  const handleDpadPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dpadPointerId.current !== e.pointerId) return;
    e.preventDefault();
    dpadPointerId.current = null;
    applyHorizontalDir(null);
  };

  const handleToggleCrouch = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setCrouchToggled((prev) => {
      const next = !prev;
      onVirtualMove('down', next);
      return next;
    });
  };

  const handleTouchJump = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (crouchToggled) {
      setCrouchToggled(false);
      onVirtualMove('down', false);
    }
    onVirtualJump();
  };

  const useGestureMode = isTouchDevice && touchMode === 'gestures';

  return (
    <>
      {/* Full-screen invisible gesture layer for mobile Option 1 mode */}
      {useGestureMode && !paused && (
        <div
          onContextMenu={(e) => e.preventDefault()}
          onPointerDown={handleGesturePointerDown}
          onPointerMove={handleGesturePointerMove}
          onPointerUp={handleGesturePointerEnd}
          onPointerCancel={handleGesturePointerEnd}
          onLostPointerCapture={handleGesturePointerEnd}
          className="fixed inset-0 z-10 touch-none select-none"
          aria-hidden="true"
        >
          {/* Floating translucent virtual thumbstick rendered ONLY while touching */}
          {stickState && (
            <div
              className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#e09f3e]/65 bg-[#120f0d]/45 flex items-center justify-center"
              style={{
                left: stickState.anchorX,
                top: stickState.anchorY,
                width: 96,
                height: 96,
              }}
            >
              <div
                className="absolute w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f3ece2]/80 bg-[#e09f3e]/45 shadow-md"
                style={{
                  left: 48 + (stickState.curX - stickState.anchorX),
                  top: 48 + (stickState.curY - stickState.anchorY),
                }}
              />
              {stickState.mode !== 'idle' && (
                <span className="absolute -top-6 px-2 py-0.5 rounded bg-[#120f0d]/85 text-[10px] font-semibold text-[#e09f3e] whitespace-nowrap">
                  {stickState.mode === 'crouch'
                    ? 'Agachar'
                    : stickState.mode === 'run'
                      ? 'Correr'
                      : 'Caminar'}
                </span>
              )}
            </div>
          )}

          {/* Subtle tap / swipe visual ripple feedback */}
          {tapFeedback && (
            <div
              className={`pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2 animate-ping ${
                tapFeedback.kind === 'throw'
                  ? 'border-[#e09f3e]'
                  : tapFeedback.kind === 'dodge'
                    ? 'border-[#78b889]'
                    : 'border-[#f3ece2]/80'
              }`}
              style={{ left: tapFeedback.x, top: tapFeedback.y }}
            />
          )}
        </div>
      )}

      <div
        className={`pointer-events-none fixed inset-0 z-20 flex flex-col justify-between pl-[max(0.65rem,env(safe-area-inset-left))] pr-[max(0.65rem,env(safe-area-inset-right))] ${
          compactLandscape
            ? 'pt-[max(0.35rem,env(safe-area-inset-top))] pb-[max(0.35rem,env(safe-area-inset-bottom))]'
            : 'sm:p-5 pt-[max(0.65rem,env(safe-area-inset-top))] pb-[max(0.65rem,env(safe-area-inset-bottom))]'
        }`}
      >
      {/* Top Perimeter Status Clusters */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2 sm:gap-3">
          {/* Left: Vitality, Stones, Allies, Warmth & Checkpoints */}
          <div
            className={`bg-[#120f0d]/82 border border-[#f3ece2]/15 rounded-md ${
              compactLandscape
                ? 'px-2 py-1 max-w-[260px]'
                : 'px-2.5 py-2 sm:px-3.5 sm:py-2.5 max-w-[270px] sm:max-w-[380px]'
            }`}
          >
            {!compactLandscape && (
              <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#e09f3e] font-semibold">
                <span className="shrink-0">{hud.actTitle.split(':')[0]}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#d4c8b6] font-normal truncate">{hud.sceneName}</span>
              </div>
            )}

            <div
              className={`flex flex-wrap items-center ${
                compactLandscape ? 'gap-1.5' : 'mt-1.5 sm:mt-2 gap-2 sm:gap-3'
              }`}
            >
              {/* Custom SVG vitality pips + numeric readout */}
              <div className="flex items-center gap-0.5 sm:gap-1" aria-label={`Vitalidad ${hud.health} de ${hud.maxHealth}`}>
                {Array.from({ length: hud.maxHealth }).map((_, idx) => {
                  const filled = idx < hud.health;
                  return (
                    <svg
                      key={idx}
                      viewBox="0 0 16 16"
                      className={compactLandscape ? 'w-3 h-3' : 'w-3.5 h-3.5 sm:w-4 sm:h-4'}
                    >
                      <polygon
                        points="8,1 14,8 8,15 2,8"
                        fill={filled ? '#c82828' : '#2c2521'}
                        stroke={filled ? '#f3ece2' : '#574c44'}
                        strokeOpacity="0.45"
                        strokeWidth="1"
                      />
                    </svg>
                  );
                })}
                <span
                  className={`ml-0.5 font-mono tabular-nums text-[#f3ece2] ${
                    compactLandscape ? 'text-[10px]' : 'ml-1 text-[11px] sm:text-xs'
                  }`}
                >
                  {hud.health}/{hud.maxHealth}
                </span>
              </div>

              <span className="text-[#f3ece2]/25" aria-hidden="true">|</span>

              {/* Cobblestone or Flyer ammo readout */}
              <div
                className="flex items-center gap-1"
                aria-label={`${isFlyer ? 'Volantes' : 'Adoquines'} ${hud.stones} de ${hud.maxStones}`}
              >
                {isFlyer ? (
                  <svg viewBox="0 0 16 16" className={compactLandscape ? 'w-3 h-3' : 'w-3.5 h-3.5'}>
                    <rect
                      x="2"
                      y="3"
                      width="12"
                      height="10"
                      rx="1"
                      fill="#efe3cb"
                      stroke="#120e0b"
                      strokeWidth="1"
                    />
                    <rect x="4" y="5" width="8" height="2" fill="#c82828" />
                    <line x1="4" y1="9" x2="11" y2="9" stroke="#3a2f26" strokeWidth="1.2" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 16 16" className={compactLandscape ? 'w-3 h-3' : 'w-3.5 h-3.5'}>
                    <polygon
                      points="3,10 5,4 11,3 14,9 10,13 4,13"
                      fill="#9b8f82"
                      stroke="#f3ece2"
                      strokeOpacity="0.5"
                      strokeWidth="1"
                    />
                  </svg>
                )}
                <span className={`font-mono tabular-nums text-[#f3ece2] ${compactLandscape ? 'text-[10px]' : 'text-[11px] sm:text-xs'}`}>
                  {hud.stones}
                </span>
              </div>

              {!compactLandscape && (
                <>
                  <span className="text-[#f3ece2]/25 hidden sm:inline" aria-hidden="true">|</span>
                  <span className="hidden sm:inline font-mono text-xs tabular-nums text-[#cbbda9]">
                    Control {hud.checkpointIndex}/{hud.totalCheckpoints}
                  </span>
                </>
              )}

              {hud.alliesActive > 0 && (
                <>
                  <span className="text-[#f3ece2]/25" aria-hidden="true">|</span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono tabular-nums text-[#e09f3e] ${
                      compactLandscape ? 'text-[10px]' : 'text-[11px] sm:text-xs'
                    }`}
                  >
                    <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    {hud.alliesActive}
                  </span>
                </>
              )}

              {hud.pamphletsTotalInAct > 0 && (
                <>
                  <span className="text-[#f3ece2]/25" aria-hidden="true">|</span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono tabular-nums text-[#f0d8a8] ${
                      compactLandscape ? 'text-[10px]' : 'text-[11px] sm:text-xs'
                    }`}
                    title="Panfletos históricos recogidos en este acto"
                    aria-label={`Panfletos ${hud.pamphletsCollectedInAct} de ${hud.pamphletsTotalInAct}`}
                  >
                    <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#e09f3e]" />
                    {hud.pamphletsCollectedInAct}/{hud.pamphletsTotalInAct}
                  </span>
                </>
              )}

              {Boolean(hud.keysTotal && hud.keysTotal > 0) && (
                <>
                  <span className="text-[#f3ece2]/25" aria-hidden="true">|</span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono tabular-nums text-[#f2ca68] ${
                      compactLandscape ? 'text-[10px]' : 'text-[11px] sm:text-xs'
                    }`}
                    title="Llaves del penal de Ushuaia en tu poder"
                    aria-label={`Llaves ${hud.keysHeld ?? 0} de ${hud.keysTotal}`}
                  >
                    <KeyRound className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#e8b948]" />
                    {hud.keysHeld ?? 0}/{hud.keysTotal}
                  </span>
                </>
              )}

              {Boolean(hud.coalitionTotal && hud.coalitionTotal > 0) && (
                <>
                  <span className="text-[#f3ece2]/25" aria-hidden="true">|</span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono tabular-nums text-[#e8b948] ${
                      compactLandscape ? 'text-[10px]' : 'text-[11px] sm:text-xs'
                    }`}
                    title="Adhesiones reunidas (FORA, Partido Socialista y Partido Comunista)"
                    aria-label={`Adhesiones ${hud.coalitionCount ?? 0} de ${hud.coalitionTotal}`}
                  >
                    <Flag className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#e09f3e]" />
                    {hud.coalitionCount ?? 0}/{hud.coalitionTotal}
                  </span>
                </>
              )}
            </div>

            {/* Stamina meter */}
            <div
              className={`flex items-center gap-1.5 ${compactLandscape ? 'mt-1' : 'mt-1.5 sm:mt-2 sm:gap-2'}`}
              aria-label={`Estamina ${hud.stamina} por ciento${hud.staminaExhausted ? ', fatigado' : ''}`}
              title="Estamina: se consume al correr, saltar o esquivar; se recupera al permanecer quieto"
            >
              <Wind
                className={`shrink-0 ${compactLandscape ? 'w-3 h-3' : 'w-3.5 h-3.5'} ${
                  hud.staminaExhausted
                    ? 'text-[#c82828]'
                    : hud.stamina < 30
                      ? 'text-[#e09f3e]'
                      : 'text-[#78b889]'
                }`}
              />
              <div className="flex-1 h-1.5 bg-[#26201c] rounded-sm overflow-hidden">
                <div
                  className={`h-full transition-all duration-100 ${
                    hud.staminaExhausted
                      ? 'bg-[#c82828] animate-pulse'
                      : hud.stamina < 30
                        ? 'bg-[#e09f3e]'
                        : 'bg-[#78b889]'
                  }`}
                  style={{ width: `${Math.max(0, Math.min(100, (hud.stamina / hud.maxStamina) * 100))}%` }}
                />
              </div>
              <span
                className={`font-mono text-[10px] sm:text-[11px] tabular-nums min-w-[30px] text-right ${
                  hud.staminaExhausted ? 'text-[#fca5a5] font-semibold' : 'text-[#d4c8b6]'
                }`}
              >
                {hud.staminaExhausted ? 'Fatiga' : `${hud.stamina}%`}
              </span>
              {!compactLandscape && (
                <button
                  type="button"
                  onClick={onTogglePace}
                  title="Alternar entre Caminar (sigilo) y Correr (Shift)"
                  aria-label={`Ritmo actual: ${hud.paceMode === 'run' ? 'Correr' : 'Caminar'}. Pulsa para cambiar`}
                  className={`pointer-events-auto hidden sm:inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-semibold transition-colors cursor-pointer shrink-0 ${
                    hud.paceMode === 'run'
                      ? 'bg-[#e09f3e]/20 border-[#e09f3e]/70 text-[#f3d18a]'
                      : 'bg-[#1c1714] border-[#f3ece2]/20 text-[#d4c8b6] hover:border-[#f3ece2]/40'
                  }`}
                >
                  {hud.paceMode === 'run' ? 'Correr' : 'Caminar'}
                </button>
              )}
            </div>

            {hud.hasWarmth && (
              <div className={`flex items-center gap-1.5 ${compactLandscape ? 'mt-0.5' : 'mt-1.5 sm:gap-2'}`}>
                <Flame className={`${compactLandscape ? 'w-3 h-3' : 'w-3.5 h-3.5'} text-[#e09f3e] shrink-0`} />
                <div className="flex-1 h-1.5 bg-[#24303c] rounded-sm overflow-hidden">
                  <div
                    className={`h-full transition-all duration-150 ${
                      hud.warmth < 30 ? 'bg-[#6fb3e8]' : 'bg-[#e09f3e]'
                    }`}
                    style={{ width: `${hud.warmth}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] sm:text-[11px] tabular-nums text-[#d8e4ef] min-w-[30px] text-right">
                  {hud.warmth}%
                </span>
              </div>
            )}
          </div>

          {/* Center: Single-row compact objective + visibility on landscape phones; stacked on desktop/tablet */}
          {compactLandscape ? (
            <div className="flex items-center gap-1.5 min-w-0 max-w-[310px]">
              <div className="min-w-0 flex-1 truncate bg-[#120f0d]/78 border border-[#f3ece2]/12 rounded-md px-2 py-1 text-[10px] text-[#ebe1d3]">
                {hud.objectiveText}
              </div>
              <VisibilityEyeBadge stealthState={hud.stealthState} alertLevel={hud.alertLevel} compact />
            </div>
          ) : (
            <div className="hidden md:flex flex-col items-center gap-1.5 max-w-md text-center">
              <div className="bg-[#120f0d]/80 border border-[#f3ece2]/12 rounded-md px-4 py-1.5 text-xs text-[#ebe1d3]">
                {hud.objectiveText}
              </div>
              <VisibilityEyeBadge stealthState={hud.stealthState} alertLevel={hud.alertLevel} />
            </div>
          )}

          {/* Right: Timer, Audio, Optional Fullscreen & Pause Buttons */}
          <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 shrink-0">
            {!compactLandscape && (
              <div className="hidden sm:block bg-[#120f0d]/85 border border-[#f3ece2]/15 rounded-md px-3 py-2 font-mono text-xs tabular-nums text-[#d4c8b6]">
                {formatTime(hud.elapsedSeconds)}
              </div>
            )}
            <button
              type="button"
              onClick={onToggleMusicMute}
              aria-label={musicMuted ? 'Activar música de fondo' : 'Silenciar música de fondo'}
              title={musicMuted ? 'Activar música (solo SFX activos)' : 'Silenciar solo música'}
              className={`relative inline-flex items-center justify-center bg-[#120f0d]/82 hover:bg-[#231d19] border rounded-md transition-colors cursor-pointer ${
                compactLandscape ? 'w-8 h-8' : 'w-9 h-9 sm:w-10 sm:h-10'
              } ${
                musicMuted ? 'border-[#f3ece2]/15 text-[#7c7065]' : 'border-[#f3ece2]/20 text-[#e09f3e]'
              }`}
            >
              <Music className={compactLandscape ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
              {musicMuted && (
                <span className="absolute w-5 h-0.5 bg-[#c82828] rotate-45 rounded-full" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Activar todo el audio' : 'Silenciar todo el audio'}
              title={muted ? 'Activar todo el audio' : 'Silenciar música y efectos'}
              className={`inline-flex items-center justify-center bg-[#120f0d]/82 hover:bg-[#231d19] border border-[#f3ece2]/20 rounded-md text-[#f3ece2] transition-colors cursor-pointer ${
                compactLandscape ? 'w-8 h-8' : 'w-9 h-9 sm:w-10 sm:h-10'
              }`}
            >
              {muted ? (
                <VolumeX className={`${compactLandscape ? 'w-3.5 h-3.5' : 'w-4 h-4'} text-[#c82828]`} />
              ) : (
                <Volume2 className={`${compactLandscape ? 'w-3.5 h-3.5' : 'w-4 h-4'} text-[#e09f3e]`} />
              )}
            </button>
            {isTouchDevice && fullscreenSupported && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
                title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
                className={`inline-flex items-center justify-center bg-[#120f0d]/82 hover:bg-[#231d19] border border-[#f3ece2]/20 rounded-md text-[#d4c8b6] transition-colors cursor-pointer ${
                  compactLandscape ? 'w-8 h-8' : 'w-9 h-9 sm:w-10 sm:h-10'
                }`}
              >
                {isFullscreen ? (
                  <Minimize2 className={compactLandscape ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
                ) : (
                  <Maximize2 className={compactLandscape ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={onPause}
              aria-label="Pausar juego"
              className={`inline-flex items-center gap-1.5 bg-[#120f0d]/82 hover:bg-[#231d19] border border-[#f3ece2]/20 rounded-md text-xs font-medium text-[#f3ece2] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                compactLandscape ? 'h-8 px-2.5' : 'h-9 sm:h-10 px-2.5 sm:px-3.5'
              }`}
            >
              <Pause className="w-3.5 h-3.5" />
              {!compactLandscape && <span className="hidden sm:inline">Pausa</span>}
            </button>
          </div>
        </div>

        {/* Portrait Phone / Narrow Tablet Objective & Visibility Eye Strip */}
        {!compactLandscape && (
          <div className="flex md:hidden items-center justify-between gap-2">
            <div className="flex-1 truncate bg-[#120f0d]/80 border border-[#f3ece2]/12 rounded-md px-2.5 py-1 text-[11px] text-[#ebe1d3]">
              {hud.objectiveText}
            </div>
            <VisibilityEyeBadge stealthState={hud.stealthState} alertLevel={hud.alertLevel} compact />
          </div>
        )}
      </div>

      {/* Bottom Contextual Prompt + Desktop Hint / Gesture Contextual Actions or Classic Touch Buttons */}
      <div className={`flex flex-col items-center ${compactLandscape ? 'gap-1' : 'gap-2'}`}>
        {hud.promptLabel && (
          <button
            type="button"
            onPointerDown={(e) => {
              if (!isTouchDevice) return;
              e.preventDefault();
              e.stopPropagation();
              onVirtualInteract();
            }}
            onClick={() => {
              if (isTouchDevice) return;
              onVirtualInteract();
            }}
            className={`pointer-events-auto bg-[#16120f]/92 border border-[#e09f3e] text-[#f3ece2] rounded-md font-semibold shadow-lg text-center max-w-[92vw] cursor-pointer ${
              compactLandscape ? 'px-3 py-1 text-[11px]' : 'px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm'
            }`}
          >
            {hud.promptLabel}
          </button>
        )}

        {!isTouchDevice && (
          <div className="hidden sm:block text-[11px] text-[#d5c8b6]/75 bg-[#120f0d]/65 px-3 py-1 rounded-md">
            {isFlyer
              ? 'Shift: Caminar / Correr · Q / Clic: Tirar volante · F: Empujón · C / Ctrl: Esquive ágil · S: Agacharse · E: Interactuar'
              : 'Shift: Caminar / Correr · Q / Clic: Tirar adoquín · F: Golpe · C / Ctrl: Esquivar · S: Agacharse · E: Interactuar'}
          </div>
        )}

        {/* Gesture Mode: Clean screen with ONLY contextual Action / Melee / Crouch-stand buttons */}
        {useGestureMode && (
          <div
            onContextMenu={(e) => e.preventDefault()}
            className="w-full flex items-end justify-between gap-2 touch-none select-none"
          >
            <div className="flex items-center gap-1.5">
              {crouchToggled && (
                <button
                  type="button"
                  onPointerDown={handleToggleCrouch}
                  className="pointer-events-auto inline-flex items-center gap-1.5 px-3 h-10 rounded-md border border-[#e09f3e] bg-[#1a1512]/90 text-xs font-semibold text-[#f3ece2] shadow-md touch-none select-none"
                >
                  <ArrowDown className="w-3.5 h-3.5 text-[#e09f3e]" />
                  <span>Agachado (tocar para pararse)</span>
                </button>
              )}
              {!crouchToggled && gestureHintVisible && (
                <div className="px-2.5 py-1 rounded-md bg-[#120f0d]/75 border border-[#f3ece2]/12 text-[10px] sm:text-[11px] text-[#d5c8b6] max-w-[68vw]">
                  Izq: desliza para caminar/correr/agachar · Der: toca para saltar · Toca arriba/guardia: {isFlyer ? 'volante' : 'adoquín'} · Desliza der: esquivar
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              {hud.nearbyGuardInMelee && (
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onVirtualMelee();
                  }}
                  className="pointer-events-auto min-w-[84px] h-12 px-4 rounded-md bg-[#2a1f19]/92 active:bg-[#3f2e25] border-2 border-[#f3ece2]/55 text-xs sm:text-sm font-bold text-[#f3ece2] shadow-lg transition-transform active:scale-95 touch-none select-none"
                >
                  {isFlyer ? 'Empujón' : 'Golpe'}
                </button>
              )}
              {hud.promptLabel && (
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onVirtualInteract();
                  }}
                  className="pointer-events-auto min-w-[96px] h-12 px-4 rounded-md bg-[#b52222] active:bg-[#d12d2d] border-2 border-[#e09f3e] text-xs sm:text-sm font-bold text-[#f3ece2] shadow-lg transition-transform active:scale-95 touch-none select-none"
                >
                  Acción
                </button>
              )}
            </div>
          </div>
        )}

        {/* Classic Touch Buttons Mode (selectable from Pause Menu) */}
        {isTouchDevice && touchMode === 'buttons' && (
          <div
            onContextMenu={(e) => e.preventDefault()}
            className="pointer-events-auto flex items-end justify-between w-full gap-2 touch-none select-none"
          >
            {/* Left-hand D-Pad: Slide-capable Left / Right + Crouch & Pace Toggles */}
            <div className={`flex flex-col items-start ${compactLandscape ? 'gap-1' : 'items-center gap-1.5'}`}>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onPointerDown={handleToggleCrouch}
                  aria-label="Agacharse o ocultarse"
                  className={`inline-flex items-center justify-center gap-1 rounded-md border font-semibold transition-colors touch-none select-none ${
                    compactLandscape ? 'px-2 h-7 text-[10px]' : 'px-2.5 h-9 text-[11px]'
                  } ${
                    crouchToggled
                      ? 'bg-[#e09f3e]/25 border-[#e09f3e] text-[#f3ece2]'
                      : 'bg-[#120f0d]/76 border-[#f3ece2]/25 text-[#d5c8b6]'
                  }`}
                >
                  <ArrowDown className={compactLandscape ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
                  <span>{crouchToggled ? 'Agachado' : 'Agachar'}</span>
                </button>
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onTogglePace();
                  }}
                  aria-label="Alternar entre caminar y correr"
                  className={`inline-flex items-center justify-center rounded-md border font-semibold transition-colors touch-none select-none ${
                    compactLandscape ? 'px-2 h-7 text-[10px]' : 'px-2.5 h-9 text-[11px]'
                  } ${
                    hud.paceMode === 'run'
                      ? 'bg-[#e09f3e]/25 border-[#e09f3e] text-[#f3ece2]'
                      : 'bg-[#120f0d]/76 border-[#f3ece2]/25 text-[#d5c8b6]'
                  }`}
                >
                  <span>{hud.paceMode === 'run' ? 'Correr' : 'Caminar'}</span>
                </button>
              </div>

              <div
                ref={dpadRef}
                onPointerDown={handleDpadPointerDown}
                onPointerMove={handleDpadPointerMove}
                onPointerUp={handleDpadPointerEnd}
                onPointerCancel={handleDpadPointerEnd}
                onLostPointerCapture={handleDpadPointerEnd}
                className="flex items-stretch rounded-md overflow-hidden border border-[#f3ece2]/25 bg-[#120f0d]/76 touch-none select-none shadow-lg"
                role="group"
                aria-label="Desplazamiento horizontal"
              >
                <div
                  className={`flex items-center justify-center border-r border-[#f3ece2]/15 transition-colors ${
                    compactLandscape ? 'w-14 h-11' : 'w-16 h-14 sm:w-[70px] sm:h-[58px]'
                  } ${
                    activeDir === 'left' ? 'bg-[#e09f3e]/30 text-[#f3ece2]' : 'text-[#e6dccf]'
                  }`}
                >
                  <ArrowLeft className={compactLandscape ? 'w-5 h-5' : 'w-6 h-6'} />
                </div>
                <div
                  className={`flex items-center justify-center transition-colors ${
                    compactLandscape ? 'w-14 h-11' : 'w-16 h-14 sm:w-[70px] sm:h-[58px]'
                  } ${
                    activeDir === 'right' ? 'bg-[#e09f3e]/30 text-[#f3ece2]' : 'text-[#e6dccf]'
                  }`}
                >
                  <ArrowRight className={compactLandscape ? 'w-5 h-5' : 'w-6 h-6'} />
                </div>
              </div>
            </div>

            {/* Right-hand Actions: Compact 2-row layout in phone landscape, spacious cluster in portrait/tablet */}
            {compactLandscape ? (
              <div className="flex flex-col items-end gap-1">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onVirtualDodge();
                    }}
                    aria-label="Esquivar"
                    className={`inline-flex items-center justify-center gap-1 px-2.5 h-8 rounded-md border text-[11px] font-semibold transition-transform active:scale-95 touch-none select-none ${
                      hud.staminaExhausted || hud.stamina < (isFlyer ? 14 : 22)
                        ? 'bg-[#171310]/72 border-[#f3ece2]/15 text-[#8c7f72]'
                        : 'bg-[#1a1512]/78 border-[#78b889]/65 text-[#e6f2e8]'
                    }`}
                  >
                    <Wind className="w-3 h-3" />
                    <span>Esquivar</span>
                  </button>

                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onVirtualThrow();
                    }}
                    className={`px-2.5 h-8 rounded-md border text-[11px] font-semibold transition-transform active:scale-95 touch-none select-none ${
                      hud.stones > 0
                        ? 'bg-[#251f1b]/78 border-[#f3ece2]/30 text-[#f3ece2]'
                        : 'bg-[#171310]/72 border-[#f3ece2]/15 text-[#8c7f72]'
                    }`}
                  >
                    {isFlyer ? 'Volante' : 'Adoquín'} · {hud.stones}
                  </button>

                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onVirtualInteract();
                    }}
                    className={`px-3 h-8 rounded-md border text-[11px] font-semibold transition-transform active:scale-95 touch-none select-none ${
                      hud.promptLabel
                        ? 'bg-[#b52222] border-[#e09f3e] text-[#f3ece2] shadow-md'
                        : 'bg-[#2a1715]/78 border-[#c82828]/50 text-[#f3ece2]/90'
                    }`}
                  >
                    Acción
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onVirtualMelee();
                    }}
                    className="min-w-[76px] h-11 px-3 rounded-md bg-[#251f1b]/80 active:bg-[#3a3029] border border-[#f3ece2]/30 text-xs font-semibold text-[#f3ece2] transition-transform active:scale-95 touch-none select-none"
                  >
                    {isFlyer ? 'Empujón' : 'Golpe'}
                  </button>

                  <button
                    type="button"
                    onPointerDown={handleTouchJump}
                    className="min-w-[92px] h-11 px-3.5 rounded-md bg-[#1a1512]/85 active:bg-[#e09f3e]/25 border-2 border-[#e09f3e]/75 text-xs font-bold text-[#f3ece2] inline-flex items-center justify-center gap-1 transition-transform active:scale-95 touch-none select-none"
                  >
                    <ArrowUp className="w-4 h-4 text-[#e09f3e]" />
                    <span>Saltar</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-end gap-1.5">
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onVirtualDodge();
                  }}
                  aria-label="Esquivar"
                  className={`inline-flex items-center justify-center gap-1 px-3.5 h-9 rounded-md border text-[11px] font-semibold transition-transform active:scale-95 touch-none select-none ${
                    hud.staminaExhausted || hud.stamina < (isFlyer ? 14 : 22)
                      ? 'bg-[#171310]/80 border-[#f3ece2]/15 text-[#8c7f72]'
                      : 'bg-[#1a1512]/90 border-[#78b889]/65 text-[#e6f2e8]'
                  }`}
                >
                  <Wind className="w-3.5 h-3.5" />
                  <span>Esquivar</span>
                </button>

                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onVirtualThrow();
                    }}
                    className={`min-w-[74px] h-11 px-2.5 rounded-md border text-xs font-semibold transition-transform active:scale-95 touch-none select-none ${
                      hud.stones > 0
                        ? 'bg-[#251f1b]/90 border-[#f3ece2]/30 text-[#f3ece2]'
                        : 'bg-[#171310]/80 border-[#f3ece2]/15 text-[#8c7f72]'
                    }`}
                  >
                    {isFlyer ? 'Volante' : 'Adoquín'} · {hud.stones}
                  </button>

                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onVirtualInteract();
                    }}
                    className={`min-w-[74px] h-11 px-2.5 rounded-md border text-xs font-semibold transition-transform active:scale-95 touch-none select-none ${
                      hud.promptLabel
                        ? 'bg-[#b52222] border-[#e09f3e] text-[#f3ece2] shadow-md'
                        : 'bg-[#2a1715]/90 border-[#c82828]/50 text-[#f3ece2]/90'
                    }`}
                  >
                    Acción
                  </button>

                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onVirtualMelee();
                    }}
                    className="min-w-[74px] h-13 px-2.5 rounded-md bg-[#251f1b]/90 active:bg-[#3a3029] border border-[#f3ece2]/30 text-xs font-semibold text-[#f3ece2] transition-transform active:scale-95 touch-none select-none"
                  >
                    {isFlyer ? 'Empujón' : 'Golpe'}
                  </button>

                  <button
                    type="button"
                    onPointerDown={handleTouchJump}
                    className="min-w-[74px] h-13 px-3 rounded-md bg-[#1a1512]/95 active:bg-[#e09f3e]/25 border-2 border-[#e09f3e]/75 text-xs font-bold text-[#f3ece2] inline-flex items-center justify-center gap-1 transition-transform active:scale-95 touch-none select-none"
                  >
                    <ArrowUp className="w-4 h-4 text-[#e09f3e]" />
                    <span>Saltar</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
    </>
  );
}
