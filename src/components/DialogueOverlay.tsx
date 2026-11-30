import { useEffect, useState } from 'react';
import { chiptune } from '../audio/chiptuneEngine';
import { DialogueLine, SpeakerId } from '../game/types';

interface DialogueOverlayProps {
  lines: DialogueLine[];
  onFinish: () => void;
}

function CharacterPortrait({ speaker }: { speaker: SpeakerId }) {
  const bg =
    speaker === 'simon'
      ? '#261815'
      : speaker === 'militante' || speaker === 'salvadora'
        ? '#29171e'
        : speaker === 'apolinario'
          ? '#17222d'
          : speaker === 'socialista'
            ? '#261d19'
            : speaker === 'comunista'
              ? '#291515'
              : speaker === 'compa'
                ? '#231e19'
                : '#1c1917';

  return (
    <svg
      viewBox="0 0 80 80"
      className="w-16 h-16 sm:w-20 sm:h-20 [@media(max-height:500px)]:w-12 [@media(max-height:500px)]:h-12 shrink-0 rounded-md border border-[#f3ece2]/20"
      aria-hidden="true"
    >
      <rect width="80" height="80" fill={bg} />
      {/* Subtle crosshatch texture */}
      <line x1="0" y1="18" x2="80" y2="18" stroke="#f3ece2" strokeOpacity="0.06" />
      <line x1="0" y1="36" x2="80" y2="36" stroke="#f3ece2" strokeOpacity="0.06" />
      <line x1="0" y1="54" x2="80" y2="54" stroke="#f3ece2" strokeOpacity="0.06" />

      {speaker === 'narrator' ? (
        <g>
          <rect x="20" y="18" width="40" height="44" fill="none" stroke="#e09f3e" strokeWidth="2" />
          <line x1="27" y1="29" x2="53" y2="29" stroke="#e09f3e" strokeWidth="2" />
          <line x1="27" y1="39" x2="53" y2="39" stroke="#d5c8b6" strokeWidth="1.5" />
          <line x1="27" y1="48" x2="45" y2="48" stroke="#d5c8b6" strokeWidth="1.5" />
        </g>
      ) : (
        <g>
          {/* Shoulders & Coat */}
          <path
            d="M12,80 L18,56 L62,56 L68,80 Z"
            fill={speaker === 'militante' ? '#422327' : speaker === 'salvadora' ? '#3d2028' : '#171514'}
          />
          {/* Red neckerchief for libertarian & communist militants */}
          {(speaker === 'simon' ||
            speaker === 'compa' ||
            speaker === 'militante' ||
            speaker === 'salvadora' ||
            speaker === 'comunista') && (
            <path d="M30,54 L50,54 L42,66 L36,66 Z" fill="#c82828" />
          )}
          {/* Head */}
          <circle cx="40" cy="36" r="14" fill="#e5ccb0" />
          {/* Eyes */}
          <circle cx="35" cy="35" r="1.6" fill="#1b1715" />
          <circle cx="45" cy="35" r="1.6" fill="#1b1715" />
          {/* Mustache for Apolinario / socialist delegate */}
          {(speaker === 'apolinario' || speaker === 'socialista') && (
            <path d="M34,42 Q40,39 46,42" stroke="#2d241e" strokeWidth="2.5" fill="none" />
          )}
          {/* Period cap / cloche hat / hair */}
          {speaker === 'simon' || speaker === 'comunista' ? (
            <g>
              <path d="M24,30 Q40,16 56,30 L58,33 L24,33 Z" fill="#191614" />
              <rect x="38" y="30" width="22" height="3" fill="#12100e" />
            </g>
          ) : speaker === 'militante' || speaker === 'salvadora' ? (
            <g>
              <path d="M22,33 Q40,15 58,33 Z" fill={speaker === 'salvadora' ? '#2c171f' : '#241418'} />
              <rect x="26" y="30" width="28" height="3" fill="#c88c6e" />
            </g>
          ) : speaker === 'socialista' ? (
            <g>
              <path d="M25,30 Q40,16 55,30 Z" fill="#1e1b18" />
              <rect x="22" y="30" width="36" height="3" fill="#151210" />
            </g>
          ) : speaker === 'apolinario' ? (
            <path d="M25,29 Q40,18 55,29 L53,34 L27,34 Z" fill="#2c3a4a" />
          ) : (
            <path d="M24,31 Q40,17 56,31 Z" fill="#2e2620" />
          )}
        </g>
      )}
    </svg>
  );
}

export function DialogueOverlay({ lines, onFinish }: DialogueOverlayProps) {
  const [index, setIndex] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);

  const current = lines[index];
  const fullText = current?.text ?? '';
  const isTyping = visibleChars < fullText.length;

  useEffect(() => {
    setIndex(0);
    setVisibleChars(0);
  }, [lines]);

  useEffect(() => {
    if (!current) return;
    if (visibleChars >= fullText.length) return;
    const timer = window.setTimeout(() => {
      setVisibleChars((c) => {
        const next = Math.min(fullText.length, c + 2);
        if (next % 6 === 0) chiptune.playSfx('dialogue');
        return next;
      });
    }, 24);
    return () => window.clearTimeout(timer);
  }, [visibleChars, fullText, current]);

  const advance = () => {
    if (!current) {
      onFinish();
      return;
    }
    if (isTyping) {
      setVisibleChars(fullText.length);
      return;
    }
    if (index + 1 < lines.length) {
      setIndex((i) => i + 1);
      setVisibleChars(0);
    } else {
      onFinish();
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        advance();
      } else if (e.code === 'Escape') {
        e.preventDefault();
        onFinish();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });

  if (!current) return null;

  return (
    <div className="fixed inset-0 z-30 flex flex-col justify-between pointer-events-auto">
      {/* Top cinematic letterbox bar */}
      <div className="h-12 sm:h-16 [@media(max-height:500px)]:h-10 bg-[#0c0a09] border-b border-[#f3ece2]/10 flex items-center justify-between px-4 sm:px-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
        <span className="text-xs font-mono tabular-nums text-[#cbbda9]">
          Escena cinematográfica · {index + 1}/{lines.length}
        </span>
        <button
          type="button"
          onClick={onFinish}
          className="px-3 py-1.5 text-xs text-[#cbbda9] hover:text-[#f3ece2] cursor-pointer whitespace-nowrap"
        >
          Omitir diálogo
        </button>
      </div>

      {/* Clickable center area to advance */}
      <div className="flex-1" onClick={advance} />

      {/* Bottom cinematic letterbox dialogue panel */}
      <div
        onClick={advance}
        className="bg-[#0c0a09]/95 border-t border-[#e09f3e]/35 px-4 sm:px-10 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] py-4 sm:py-5 [@media(max-height:500px)]:py-2.5 pb-[max(1rem,env(safe-area-inset-bottom))] max-h-[55dvh] [@media(max-height:500px)]:max-h-[68dvh] overflow-y-auto cursor-pointer"
      >
        <div className="max-w-4xl mx-auto flex items-start gap-3 sm:gap-6">
          <CharacterPortrait speaker={current.speaker} />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline gap-2 mb-1.5">
              <span className="font-display text-base sm:text-lg font-bold text-[#f3ece2]">
                {current.name}
              </span>
              <span aria-hidden="true" className="text-[#e09f3e]">·</span>
              <span className="text-xs text-[#e09f3e] font-medium">
                {current.role}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#e6dccf] leading-relaxed min-h-[2.8rem]">
              {fullText.slice(0, visibleChars)}
            </p>
            <div className="mt-2 flex justify-end text-xs text-[#cbbda9]">
              <span>{isTyping ? 'Toca o pulsa Espacio para completar' : 'Toca para continuar →'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
