import { useCallback, useEffect, useRef, useState } from 'react';
import { chiptune } from './audio/chiptuneEngine';
import { BrandSplashScreen } from './components/BrandSplashScreen';
import { CopyleftModal } from './components/CopyleftModal';
import { DialogueOverlay } from './components/DialogueOverlay';
import { FlyerStudio } from './components/FlyerStudio';
import { GameHud } from './components/GameHud';
import {
  ActCompleteModal,
  DilemmaModal,
  GameOverModal,
  IntroActModal,
  PauseModal,
  VictoryModal,
} from './components/GameModals';
import { JournalModal } from './components/JournalModal';
import { OrientationPromptModal } from './components/OrientationPromptModal';
import { TitleScreen } from './components/TitleScreen';
import { ACTS } from './game/acts';
import { useViewportMode } from './hooks/useViewportMode';
import { GameEngine } from './game/engine';
import { HISTORICAL_PAMPHLETS } from './game/pamphlets';
import {
  ActCompletionStats,
  ActId,
  BadgeId,
  CAMPAIGN_BADGES,
  DialogueLine,
  DIFFICULTY_CONFIGS,
  DifficultyId,
  DilemmaDef,
  GameScreen,
  HudSnapshot,
  TouchControlMode,
} from './game/types';

const STORAGE_KEY = 'radowitzky_completed_acts_v1';
const BADGES_STORAGE_KEY = 'radowitzky_badges_v1';
const DIFFICULTY_STORAGE_KEY = 'radowitzky_difficulty_v1';
const PAMPHLETS_STORAGE_KEY = 'radowitzky_pamphlets_v1';
const TOUCH_MODE_STORAGE_KEY = 'radowitzky_touch_mode_v2';

function loadTouchMode(): TouchControlMode {
  try {
    const raw = localStorage.getItem(TOUCH_MODE_STORAGE_KEY);
    if (raw === 'buttons' || raw === 'gestures') return raw;
  } catch {
    // Ignore storage errors
  }
  return 'buttons';
}

function loadCompletedActs(): ActId[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((n): n is ActId => n === 1 || n === 2 || n === 3 || n === 4);
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

function loadUnlockedBadges(): BadgeId[] {
  try {
    const raw = localStorage.getItem(BADGES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const validIds = new Set<string>(CAMPAIGN_BADGES.map((b) => b.id));
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is BadgeId => typeof id === 'string' && validIds.has(id));
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

function loadDifficulty(): DifficultyId {
  try {
    const raw = localStorage.getItem(DIFFICULTY_STORAGE_KEY);
    if (raw === 'easy' || raw === 'moderate' || raw === 'hard') {
      return raw;
    }
  } catch {
    // Ignore storage errors
  }
  return 'moderate';
}

function loadUnlockedPamphlets(): string[] {
  try {
    const raw = localStorage.getItem(PAMPHLETS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const validIds = new Set<string>(HISTORICAL_PAMPHLETS.map((p) => p.id));
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

function makeInitialHud(
  actId: ActId,
  difficultyId: DifficultyId,
  unlockedPamphlets: string[]
): HudSnapshot {
  const act = ACTS[actId];
  const diff = DIFFICULTY_CONFIGS[difficultyId];
  return {
    actId,
    actTitle: `${act.roman}: ${act.title}`,
    sceneName: act.checkpoints[0]?.sceneName || act.title,
    health: diff.maxHealth,
    maxHealth: diff.maxHealth,
    stones: diff.startStones,
    maxStones: diff.maxStones,
    alliesActive: act.allies.filter((a) => a.rallied).length,
    defeatedGuards: 0,
    warmth: 100,
    hasWarmth: Boolean(act.hasWarmthMechanic),
    stamina: 100,
    maxStamina: 100,
    staminaExhausted: false,
    paceMode: 'walk',
    stealthState: 'visible',
    alertLevel: 0,
    objectiveText: act.objectiveSummary,
    promptLabel: null,
    checkpointIndex: 1,
    totalCheckpoints: act.checkpoints.length,
    hasBomb: false,
    carriageHit: false,
    rescuedCount: 0,
    totalRescues: actId === 1 ? 3 : 0,
    elapsedSeconds: 0,
    checkpointsUsed: 0,
    difficultyLabel: diff.shortLabel,
    pamphletsCollectedInAct: act.pamphlets.filter((p) => unlockedPamphlets.includes(p.id)).length,
    pamphletsTotalInAct: act.pamphlets.length,
    ammoKind: act.ammoVariant ?? 'stone',
    coalitionCount: 0,
    coalitionTotal: actId === 4 ? 3 : 0,
  };
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [currentActId, setCurrentActId] = useState<ActId>(1);
  const [difficulty, setDifficulty] = useState<DifficultyId>(() => loadDifficulty());
  const [completedActs, setCompletedActs] = useState<ActId[]>(() => loadCompletedActs());
  const completedActsRef = useRef<ActId[]>(completedActs);
  completedActsRef.current = completedActs;
  const [unlockedBadges, setUnlockedBadges] = useState<BadgeId[]>(() => loadUnlockedBadges());
  const [unlockedPamphlets, setUnlockedPamphlets] = useState<string[]>(() => loadUnlockedPamphlets());
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<BadgeId[]>([]);
  const [journalOpen, setJournalOpen] = useState(false);
  const [titleArchiveOpen, setTitleArchiveOpen] = useState(false);
  const [copyleftOpen, setCopyleftOpen] = useState(false);
  const [showBrandSplash, setShowBrandSplash] = useState(
    () => !new URLSearchParams(window.location.search).has('flyer')
  );
  const [flyerStudioOpen, setFlyerStudioOpen] = useState(
    () => new URLSearchParams(window.location.search).has('flyer')
  );
  const [portraitPromptDismissed, setPortraitPromptDismissed] = useState(false);
  const [muted, setMuted] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);
  const [audioRunning, setAudioRunning] = useState(() => chiptune.isAudioRunning());
  const [touchMode, setTouchMode] = useState<TouchControlMode>(() => loadTouchMode());

  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const musicMutedRef = useRef(musicMuted);
  musicMutedRef.current = musicMuted;

  const viewport = useViewportMode();
  const showOrientationPrompt =
    !showBrandSplash && viewport.isPhonePortrait && !portraitPromptDismissed;

  useEffect(() => {
    engineRef.current?.setPhoneMode(viewport.isPhone);
  }, [viewport.isPhone]);

  const desiredMood: 'TITLE' | 'VICTORY' | 'ACT_1' | 'ACT_2' | 'ACT_3' | 'ACT_4' =
    screen === 'TITLE'
      ? 'TITLE'
      : screen === 'VICTORY'
        ? 'VICTORY'
        : (`ACT_${currentActId}` as 'ACT_1' | 'ACT_2' | 'ACT_3' | 'ACT_4');
  const desiredMoodRef = useRef(desiredMood);
  desiredMoodRef.current = desiredMood;

  useEffect(() => {
    return chiptune.onAudioStateChange(setAudioRunning);
  }, []);

  useEffect(() => {
    if (showBrandSplash || flyerStudioOpen) return;
    if (screen === 'TITLE' && !muted && !musicMuted) {
      chiptune.startMusic('TITLE');
    }
  }, [showBrandSplash, flyerStudioOpen, screen, muted, musicMuted]);

  useEffect(() => {
    if (flyerStudioOpen || audioRunning) return;

    const unlockOnGesture = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('[data-audio-toggle="true"]')) {
        return;
      }
      chiptune.unlock();
      if (!showBrandSplash && !mutedRef.current && !musicMutedRef.current) {
        chiptune.startMusic(desiredMoodRef.current);
      }
    };

    window.addEventListener('pointerdown', unlockOnGesture, { capture: true, passive: true });
    window.addEventListener('touchend', unlockOnGesture, { capture: true, passive: true });
    window.addEventListener('click', unlockOnGesture, { capture: true, passive: true });
    window.addEventListener('keydown', unlockOnGesture, { capture: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture, { capture: true });
      window.removeEventListener('touchend', unlockOnGesture, { capture: true });
      window.removeEventListener('click', unlockOnGesture, { capture: true });
      window.removeEventListener('keydown', unlockOnGesture, { capture: true });
    };
  }, [flyerStudioOpen, audioRunning, showBrandSplash]);

  const unlockedPamphletsRef = useRef<string[]>(unlockedPamphlets);
  unlockedPamphletsRef.current = unlockedPamphlets;

  const [hud, setHud] = useState<HudSnapshot>(() =>
    makeInitialHud(1, loadDifficulty(), loadUnlockedPamphlets())
  );
  const [activeDialogue, setActiveDialogue] = useState<DialogueLine[]>([]);
  const [activeDilemma, setActiveDilemma] = useState<DilemmaDef | null>(null);
  const [dialogueMode, setDialogueMode] = useState<'opening' | 'mid' | 'closing'>('opening');
  const [actStats, setActStats] = useState<ActCompletionStats>({
    actId: 1,
    elapsedSeconds: 0,
    rescuedCount: 0,
    ralliedCount: 0,
    checkpointsUsed: 0,
    wasDetected: false,
    damageTaken: 0,
    difficulty: 'moderate',
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const wasAutoPausedByOrientationRef = useRef(false);

  const currentAct = ACTS[currentActId];

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) {
      wasAutoPausedByOrientationRef.current = false;
      return;
    }
    if (screen === 'PLAYING' && showOrientationPrompt) {
      engine.setPaused(true);
      wasAutoPausedByOrientationRef.current = true;
    } else if (wasAutoPausedByOrientationRef.current) {
      wasAutoPausedByOrientationRef.current = false;
      if (screen === 'PLAYING' && !showOrientationPrompt) {
        engine.setPaused(false);
      }
    }
  }, [screen, showOrientationPrompt]);

  const handleSelectDifficulty = useCallback((nextDiff: DifficultyId) => {
    setDifficulty(nextDiff);
    try {
      localStorage.setItem(DIFFICULTY_STORAGE_KEY, nextDiff);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const evaluateActCompletion = useCallback(
    (stats: ActCompletionStats) => {
      const prevActs = completedActsRef.current;
      const nextActs = prevActs.includes(stats.actId)
        ? prevActs
        : [...prevActs, stats.actId];

      completedActsRef.current = nextActs;
      setCompletedActs(nextActs);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextActs));
      } catch {
        // Ignore storage errors
      }

      const earnedNow: BadgeId[] = [];
      if (!stats.wasDetected) earnedNow.push('sin_deteccion');
      if (stats.checkpointsUsed === 0) earnedNow.push('sin_checkpoints');
      if (stats.damageTaken === 0) earnedNow.push('intocable');
      if (stats.actId === 1 && stats.rescuedCount >= 3 && stats.ralliedCount >= 8) {
        earnedNow.push('solidaridad_fora');
      }
      if (stats.actId === 2 && !stats.wasDetected) {
        earnedNow.push('justicia_recoleta');
      }
      if (stats.actId === 3) {
        earnedNow.push('evasion_austral');
      }
      if (stats.difficulty === 'hard') {
        earnedNow.push('revolucionario');
      }
      if ([1, 2, 3].every((id) => nextActs.includes(id as ActId))) {
        earnedNow.push('tres_actos');
      }
      if (stats.actId === 4) {
        earnedNow.push('indulto_1930');
      }

      setUnlockedBadges((prev) => {
        const freshlyUnlocked = earnedNow.filter((id) => !prev.includes(id));
        setNewlyUnlockedBadges(freshlyUnlocked);
        if (freshlyUnlocked.length === 0) return prev;
        const merged = [...prev, ...freshlyUnlocked];
        try {
          localStorage.setItem(BADGES_STORAGE_KEY, JSON.stringify(merged));
        } catch {
          // Ignore storage errors
        }
        return merged;
      });
    },
    []
  );

  const handleToggleMute = useCallback(() => {
    const wasRunning = chiptune.isAudioRunning();
    chiptune.unlock();
    if (!mutedRef.current && !wasRunning) {
      chiptune.setMuted(false);
      setMuted(false);
      if (!musicMutedRef.current) {
        chiptune.startMusic(desiredMoodRef.current);
      }
      return;
    }
    const nextMuted = chiptune.toggleMute();
    setMuted(nextMuted);
    if (!nextMuted && !musicMutedRef.current) {
      chiptune.startMusic(desiredMoodRef.current);
    }
  }, []);

  const handleToggleMusicMute = useCallback(() => {
    const wasRunning = chiptune.isAudioRunning();
    chiptune.unlock();
    if (!musicMutedRef.current && !mutedRef.current && !wasRunning) {
      chiptune.setMusicMuted(false);
      setMusicMuted(false);
      chiptune.startMusic(desiredMoodRef.current);
      return;
    }
    const nextMusicMuted = chiptune.toggleMusicMute();
    setMusicMuted(nextMusicMuted);
    if (!nextMusicMuted && !mutedRef.current) {
      chiptune.startMusic(desiredMoodRef.current);
    }
  }, []);

  const handleStartAct = useCallback(
    (actId: ActId) => {
      const done = completedActsRef.current;
      const unlocked =
        actId === 1 ||
        (actId === 2 && (done.includes(1) || done.includes(2) || done.includes(3))) ||
        (actId === 3 && (done.includes(2) || done.includes(3))) ||
        (actId === 4 && (done.includes(3) || done.includes(4)));
      if (!unlocked) return;

      chiptune.unlock();
      chiptune.startMusic(`ACT_${actId}` as 'ACT_1' | 'ACT_2' | 'ACT_3' | 'ACT_4');
      setCurrentActId(actId);
      setNewlyUnlockedBadges([]);
      setJournalOpen(false);
      setHud(makeInitialHud(actId, difficulty, unlockedPamphletsRef.current));
      setScreen('INTRO_ACT');
    },
    [difficulty]
  );

  const handleBackToTitle = useCallback(() => {
    engineRef.current?.destroy();
    engineRef.current = null;
    setJournalOpen(false);
    chiptune.setMood('TITLE');
    setScreen('TITLE');
  }, []);

  // Initialize isolated 60fps canvas engine whenever entering an act
  useEffect(() => {
    if (screen === 'TITLE') {
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;

    const act = ACTS[currentActId];
    const engine = new GameEngine(canvas, act, difficulty, {
      initialCollectedPamphlets: unlockedPamphletsRef.current,
      onCollectPamphlet: (pamphlet) => {
        setUnlockedPamphlets((prev) => {
          if (prev.includes(pamphlet.id)) return prev;
          const next = [...prev, pamphlet.id];
          try {
            localStorage.setItem(PAMPHLETS_STORAGE_KEY, JSON.stringify(next));
          } catch {
            // Ignore storage errors
          }
          return next;
        });
      },
      onHudUpdate: (snapshot) => {
        setHud(snapshot);
      },
      onTriggerDialogue: (lines) => {
        engine.setPaused(true);
        setActiveDialogue(lines);
        setDialogueMode('mid');
        setScreen('DIALOGUE');
      },
      onTriggerDilemma: (dilemma) => {
        engine.setPaused(true);
        setActiveDilemma(dilemma);
        setScreen('DILEMMA');
      },
      onActComplete: (stats) => {
        engine.setPaused(true);
        setActStats(stats);
        evaluateActCompletion(stats);
        setActiveDialogue(act.closingDialogue);
        setDialogueMode('closing');
        setScreen('DIALOGUE');
      },
      onGameOver: () => {
        engine.setPaused(true);
        setScreen('GAME_OVER');
      },
    });

    engine.setPhoneMode(viewport.isPhone);
    engine.setPaused(true);
    engine.start();
    engineRef.current = engine;

    return () => {
      engine.destroy();
      if (engineRef.current === engine) {
        engineRef.current = null;
      }
    };
  }, [currentActId, difficulty, screen === 'TITLE', evaluateActCompletion]);

  // Global Escape key for pausing during active play or closing journal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        if (screen === 'PLAYING') {
          engineRef.current?.setPaused(true);
          setJournalOpen(false);
          setScreen('PAUSED');
        } else if (screen === 'PAUSED') {
          if (journalOpen) {
            setJournalOpen(false);
          } else {
            engineRef.current?.setPaused(false);
            setScreen('PLAYING');
          }
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, journalOpen]);

  const handleBeginIntroAct = useCallback(() => {
    chiptune.unlock();
    chiptune.startMusic(`ACT_${currentActId}` as 'ACT_1' | 'ACT_2' | 'ACT_3' | 'ACT_4');
    engineRef.current?.resetActState(true);
    engineRef.current?.setPaused(true);
    setActiveDialogue(ACTS[currentActId].openingDialogue);
    setDialogueMode('opening');
    setScreen('DIALOGUE');
  }, [currentActId]);

  const handleFinishDialogue = useCallback(() => {
    if (dialogueMode === 'closing') {
      if (currentActId === 3) {
        chiptune.setMood('VICTORY');
        chiptune.playSfx('victory');
        setScreen('VICTORY');
      } else {
        setScreen('ACT_COMPLETE');
      }
    } else {
      engineRef.current?.setPaused(false);
      setScreen('PLAYING');
    }
  }, [dialogueMode, currentActId]);

  const handleChooseDilemma = useCallback((choiceId: string) => {
    engineRef.current?.applyDilemmaChoice(choiceId);
    engineRef.current?.setPaused(false);
    setActiveDilemma(null);
    setScreen('PLAYING');
  }, []);

  const handleResume = useCallback(() => {
    setJournalOpen(false);
    engineRef.current?.setPaused(false);
    setScreen('PLAYING');
  }, []);

  const handleRetryCheckpoint = useCallback(() => {
    setJournalOpen(false);
    engineRef.current?.respawnAtCheckpoint();
    setScreen('PLAYING');
  }, []);

  const handleRestartAct = useCallback(() => {
    setJournalOpen(false);
    engineRef.current?.resetActState(true);
    engineRef.current?.setPaused(false);
    setScreen('PLAYING');
  }, []);

  const handleNextAct = useCallback(() => {
    const nextId: ActId = currentActId === 1 ? 2 : currentActId === 2 ? 3 : 4;
    handleStartAct(nextId);
  }, [currentActId, handleStartAct]);

  const handlePause = useCallback(() => {
    engineRef.current?.setPaused(true);
    setJournalOpen(false);
    setScreen('PAUSED');
  }, []);

  const handleVirtualMove = useCallback((dir: 'left' | 'right' | 'down', active: boolean) => {
    engineRef.current?.setVirtualMove(dir, active);
  }, []);

  const handleVirtualJump = useCallback(() => {
    engineRef.current?.triggerVirtualJump();
  }, []);

  const handleVirtualInteract = useCallback(() => {
    engineRef.current?.triggerVirtualInteract();
  }, []);

  const handleSmartAttack = useCallback(() => {
    engineRef.current?.triggerSmartAttack();
  }, []);

  const handleVirtualMelee = useCallback(() => {
    engineRef.current?.triggerVirtualMelee();
  }, []);

  const handleVirtualDodge = useCallback((dir?: 1 | -1) => {
    engineRef.current?.triggerVirtualDodge(dir);
  }, []);

  const handleVirtualSetPace = useCallback((mode: 'walk' | 'run') => {
    engineRef.current?.setPaceMode(mode);
  }, []);

  const handleVirtualDropThrough = useCallback(() => {
    return engineRef.current?.tryDropThroughPlatform() ?? false;
  }, []);

  const handleGestureTap = useCallback(
    (
      clientX: number,
      clientY: number,
      allowGuardSnap: boolean,
      allowSceneThrow: boolean
    ): 'throw' | 'jump' => {
      return (
        engineRef.current?.handleGestureTap(clientX, clientY, allowGuardSnap, allowSceneThrow) ??
        'jump'
      );
    },
    []
  );

  const handleVirtualTogglePace = useCallback(() => {
    engineRef.current?.togglePaceMode();
  }, []);

  const handleSelectTouchMode = useCallback((next: TouchControlMode) => {
    setTouchMode(next);
    try {
      localStorage.setItem(TOUCH_MODE_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleToggleTouchMode = useCallback(() => {
    setTouchMode((prev) => {
      const next: TouchControlMode = prev === 'gestures' ? 'buttons' : 'gestures';
      try {
        localStorage.setItem(TOUCH_MODE_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  if (showBrandSplash) {
    return (
      <BrandSplashScreen
        onComplete={() => {
          chiptune.unlock();
          setShowBrandSplash(false);
        }}
      />
    );
  }

  if (flyerStudioOpen) {
    return <FlyerStudio onClose={() => setFlyerStudioOpen(false)} />;
  }

  if (screen === 'TITLE') {
    const epilogueUnlocked = completedActs.includes(3);
    const totalArchiveCount = HISTORICAL_PAMPHLETS.length + 1;
    const unlockedArchiveCount = unlockedPamphlets.length + (epilogueUnlocked ? 1 : 0);
    const isDevPreview =
      window.location.hostname.includes('ais-dev') || window.location.hostname === 'localhost';

    return (
      <>
        <TitleScreen
          completedActs={completedActs}
          difficulty={difficulty}
          unlockedBadges={unlockedBadges}
          unlockedArchiveCount={unlockedArchiveCount}
          totalArchiveCount={totalArchiveCount}
          archiveOpen={
            titleArchiveOpen || copyleftOpen || showOrientationPrompt || flyerStudioOpen
          }
          muted={muted}
          audioReady={audioRunning}
          isTouchDevice={viewport.isTouchDevice}
          touchMode={touchMode}
          onToggleMute={handleToggleMute}
          onSelectDifficulty={handleSelectDifficulty}
          onSelectTouchMode={handleSelectTouchMode}
          onStartAct={handleStartAct}
          onOpenArchive={() => setTitleArchiveOpen(true)}
          onOpenCopyleft={() => setCopyleftOpen(true)}
          onOpenFlyerStudio={isDevPreview ? () => setFlyerStudioOpen(true) : undefined}
        />
        {titleArchiveOpen && (
          <JournalModal
            unlockedPamphletIds={unlockedPamphlets}
            epilogueUnlocked={epilogueUnlocked}
            closeLabel="Volver al menú principal"
            onClose={() => setTitleArchiveOpen(false)}
          />
        )}
        {copyleftOpen && (
          <CopyleftModal
            githubUrl="https://github.com/soberaniavideojuegos/Sim-n-Radowitzky"
            onClose={() => setCopyleftOpen(false)}
          />
        )}
        {showOrientationPrompt && (
          <OrientationPromptModal
            fullscreenSupported={viewport.fullscreenSupported}
            onEnterFullscreenLandscape={viewport.enterFullscreenLandscape}
            onDismissPortrait={() => setPortraitPromptDismissed(true)}
          />
        )}
      </>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#120f0d]">
      {/* Isolated 60fps Canvas Container */}
      <div className="w-full h-full">
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>

      {/* Low-occlusion HUD during active gameplay */}
      {(screen === 'PLAYING' || screen === 'PAUSED') && (
        <GameHud
          hud={hud}
          paused={screen === 'PAUSED'}
          touchMode={touchMode}
          muted={muted}
          musicMuted={musicMuted}
          compactLandscape={viewport.isCompactLandscape}
          fullscreenSupported={viewport.fullscreenSupported}
          isFullscreen={viewport.isFullscreen}
          onToggleMute={handleToggleMute}
          onToggleMusicMute={handleToggleMusicMute}
          onToggleFullscreen={viewport.toggleFullscreen}
          onPause={handlePause}
          onVirtualMove={handleVirtualMove}
          onVirtualJump={handleVirtualJump}
          onVirtualInteract={handleVirtualInteract}
          onSmartAttack={handleSmartAttack}
          onVirtualMelee={handleVirtualMelee}
          onVirtualDodge={handleVirtualDodge}
          onSetPaceMode={handleVirtualSetPace}
          onDropThrough={handleVirtualDropThrough}
          onGestureTap={handleGestureTap}
          onTogglePace={handleVirtualTogglePace}
        />
      )}

      {/* Cinematic Act Intro */}
      {screen === 'INTRO_ACT' && (
        <IntroActModal
          act={currentAct}
          difficultyLabel={DIFFICULTY_CONFIGS[difficulty].label}
          onBegin={handleBeginIntroAct}
          onBackTitle={handleBackToTitle}
        />
      )}

      {/* Cinematic Letterbox Dialogue */}
      {screen === 'DIALOGUE' && (
        <DialogueOverlay lines={activeDialogue} onFinish={handleFinishDialogue} />
      )}

      {/* Historical Micro-Dilemma Decision */}
      {screen === 'DILEMMA' && activeDilemma && (
        <DilemmaModal dilemma={activeDilemma} onChoose={handleChooseDilemma} />
      )}

      {/* Pause Modal */}
      {screen === 'PAUSED' && !journalOpen && (
        <PauseModal
          actTitle={`${currentAct.roman}: ${currentAct.title}`}
          unlockedPamphletCount={unlockedPamphlets.length}
          totalPamphletCount={HISTORICAL_PAMPHLETS.length}
          isTouchDevice={viewport.isTouchDevice}
          touchMode={touchMode}
          onToggleTouchMode={handleToggleTouchMode}
          onResume={handleResume}
          onOpenJournal={() => setJournalOpen(true)}
          onRetryCheckpoint={handleRetryCheckpoint}
          onRestartAct={handleRestartAct}
          onBackTitle={handleBackToTitle}
        />
      )}

      {/* Historical Journal Modal accessible from Pause Menu */}
      {screen === 'PAUSED' && journalOpen && (
        <JournalModal
          currentActId={currentActId}
          unlockedPamphletIds={unlockedPamphlets}
          epilogueUnlocked={completedActs.includes(3)}
          closeLabel="Volver al menú de pausa"
          onClose={() => setJournalOpen(false)}
        />
      )}

      {/* Game Over Modal */}
      {screen === 'GAME_OVER' && (
        <GameOverModal
          actId={currentActId}
          sceneName={hud.sceneName}
          onRetryCheckpoint={handleRetryCheckpoint}
          onRestartAct={handleRestartAct}
          onBackTitle={handleBackToTitle}
        />
      )}

      {/* Act Complete Modal */}
      {screen === 'ACT_COMPLETE' && (
        <ActCompleteModal
          act={currentAct}
          elapsedSeconds={actStats.elapsedSeconds}
          rescuedCount={actStats.rescuedCount}
          checkpointsUsed={actStats.checkpointsUsed}
          wasDetected={actStats.wasDetected}
          dilemmaOutcome={actStats.dilemmaOutcome}
          newlyUnlockedBadges={newlyUnlockedBadges}
          onNextAct={handleNextAct}
          onBackTitle={handleBackToTitle}
        />
      )}

      {/* Victory Epilogue Modal */}
      {screen === 'VICTORY' && (
        <VictoryModal
          elapsedSeconds={actStats.elapsedSeconds}
          checkpointsUsed={actStats.checkpointsUsed}
          wasDetected={actStats.wasDetected}
          dilemmaOutcome={actStats.dilemmaOutcome}
          newlyUnlockedBadges={newlyUnlockedBadges}
          onPlayExtraAct={() => handleStartAct(4)}
          onPlayAgain={() => handleStartAct(1)}
          onBackTitle={handleBackToTitle}
        />
      )}

      {/* Phone-only dismissible orientation recommendation */}
      {showOrientationPrompt && (
        <OrientationPromptModal
          fullscreenSupported={viewport.fullscreenSupported}
          onEnterFullscreenLandscape={viewport.enterFullscreenLandscape}
          onDismissPortrait={() => setPortraitPromptDismissed(true)}
        />
      )}
    </div>
  );
}
