import { useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Lock,
  EyeOff,
  Flag,
  Shield,
  Users,
  Crosshair,
  Anchor,
  Flame,
  Star,
  BookOpen,
} from 'lucide-react';
import { ACTS, TITLE_BACKDROP_URL } from '../game/acts';
import {
  ActId,
  BadgeDef,
  BadgeId,
  CAMPAIGN_BADGES,
  DIFFICULTY_CONFIGS,
  DifficultyId,
  TouchControlMode,
} from '../game/types';
import { SoberaniaSeal } from './SoberaniaSeal';

interface TitleScreenProps {
  completedActs: ActId[];
  difficulty: DifficultyId;
  unlockedBadges: BadgeId[];
  unlockedArchiveCount: number;
  totalArchiveCount: number;
  archiveOpen: boolean;
  muted: boolean;
  audioReady?: boolean;
  isTouchDevice?: boolean;
  touchMode?: TouchControlMode;
  onToggleMute: () => void;
  onSelectDifficulty: (difficulty: DifficultyId) => void;
  onSelectTouchMode?: (mode: TouchControlMode) => void;
  onStartAct: (actId: ActId) => void;
  onOpenArchive: () => void;
  onOpenCopyleft?: () => void;
  onOpenFlyerStudio?: () => void;
}

export function BadgeGlyph({
  icon,
  unlocked,
  className = 'w-4 h-4',
}: {
  icon: BadgeDef['icon'];
  unlocked: boolean;
  className?: string;
}) {
  if (!unlocked) return <Lock className={className} />;
  switch (icon) {
    case 'shadow':
      return <EyeOff className={className} />;
    case 'flag':
      return <Flag className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'target':
      return <Crosshair className={className} />;
    case 'anchor':
      return <Anchor className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'star':
      return <Star className={className} />;
  }
}

export function TitleScreen({
  completedActs,
  difficulty,
  unlockedBadges,
  unlockedArchiveCount,
  totalArchiveCount,
  archiveOpen,
  muted,
  audioReady = true,
  isTouchDevice = false,
  touchMode = 'buttons',
  onToggleMute,
  onSelectDifficulty,
  onSelectTouchMode,
  onStartAct,
  onOpenArchive,
  onOpenCopyleft,
  onOpenFlyerStudio,
}: TitleScreenProps) {
  useEffect(() => {
    if (archiveOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON') return;
        e.preventDefault();
        onStartAct(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [archiveOpen, onStartAct]);

  const actList: ActId[] = [1, 2, 3];
  const difficultyList: DifficultyId[] = ['easy', 'moderate', 'hard'];
  const activeDiff = DIFFICULTY_CONFIGS[difficulty];

  return (
    <div className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-[#120f0d] text-[#f3ece2]">
      {/* Fixed Backdrop Layer so scrolling on small mobile screens keeps art full-bleed */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1f1713] via-[#120f0d] to-[#0d141c]" />
        <img
          src={TITLE_BACKDROP_URL}
          alt="Buenos Aires en 1909 bajo luz de faroles a gas"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover animate-slow-pan opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#100d0b]/95 via-[#100d0b]/82 to-[#100d0b]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#100d0b]/95 via-transparent to-[#100d0b]/45" />
      </div>

      <div className="relative z-10 min-h-full flex flex-col justify-between">
        {/* Top bar & audio toggle */}
        <div className="flex items-center justify-between gap-3 px-5 sm:px-10 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-4 sm:pt-6">
          <div>
            {onOpenFlyerStudio && (
              <button
                type="button"
                onClick={onOpenFlyerStudio}
                className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 min-h-[40px] text-xs font-medium text-[#e09f3e] bg-[#1e1814]/90 border border-[#e09f3e]/45 rounded-md hover:border-[#e09f3e] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Ver Flyers (IG / X)</span>
              </button>
            )}
          </div>
          <button
            type="button"
            data-audio-toggle="true"
            onClick={onToggleMute}
            aria-label={
              muted
                ? 'Música 8-bit silenciada, pulsa para activar'
                : audioReady
                  ? 'Música 8-bit: Hijos del pueblo, pulsa para silenciar'
                  : 'Activar música 8-bit'
            }
            className={`inline-flex items-center gap-2 px-3 sm:px-4 py-2 min-h-[40px] text-xs font-medium text-[#f3ece2] bg-[#1e1814]/90 border rounded-md hover:border-[#e09f3e]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              !muted && !audioReady
                ? 'border-[#e09f3e]/55'
                : 'border-[#f3ece2]/20'
            }`}
          >
            {muted ? (
              <VolumeX className="w-4 h-4 text-[#c82828]" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#e09f3e]" />
            )}
            <span className="sm:hidden">
              {muted ? 'Silencio' : audioReady ? '8-bit' : 'Activar música'}
            </span>
            <span className="hidden sm:inline">
              {muted
                ? 'Música 8-bit: Silencio'
                : audioReady
                  ? 'Música 8-bit: Hijos del pueblo'
                  : 'Activar música 8-bit'}
            </span>
          </button>
        </div>

        {/* Main Content: Title + Difficulty + Acts on left, Archival Badges Showcase on right */}
        <main className="px-5 sm:px-10 lg:px-14 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] py-5 sm:py-7 w-full max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-7 lg:gap-9 items-start">
            {/* Left Column: Emblem, Synopsis, Difficulty & Campaign Launch */}
            <div>
              <div className="mb-3 sm:mb-4">
                <svg
                  viewBox="0 0 460 124"
                  className="w-full max-w-[440px] h-auto overflow-visible"
                  role="img"
                  aria-label="Simón Radowitzky: Justicia obrera y libertad"
                >
                  <g transform="translate(0, 6)">
                    <circle cx="14" cy="14" r="12" fill="none" stroke="#c82828" strokeWidth="1.5" />
                    <polygon
                      points="14,4 16.8,11.2 24,14 16.8,16.8 14,24 11.2,16.8 4,14 11.2,11.2"
                      fill="#c82828"
                    />
                    <line x1="36" y1="14" x2="180" y2="14" stroke="#e09f3e" strokeOpacity="0.45" strokeWidth="1" />
                    <text
                      x="192"
                      y="18"
                      fill="#e09f3e"
                      fontSize="11"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      letterSpacing="2.4"
                      fontWeight="600"
                    >
                      CRÓNICA EN TRES ACTOS
                    </text>
                  </g>

                  <text
                    x="0"
                    y="68"
                    fill="#f3ece2"
                    fontSize="43"
                    fontFamily="Fraunces, Georgia, serif"
                    fontWeight="700"
                    letterSpacing="-0.5"
                  >
                    Simón Radowitzky
                  </text>
                  <text
                    x="2"
                    y="100"
                    fill="#d7cbb9"
                    fontSize="20.5"
                    fontFamily="Fraunces, Georgia, serif"
                    fontWeight="600"
                  >
                    Justicia obrera y libertad
                  </text>
                </svg>
              </div>

              <p className="text-sm text-[#d5c8b6] leading-relaxed max-w-xl mb-5">
                Un recorrido por las luchas de la clase obrera argentina a comienzos del siglo XX.
                Sortea la represión de la Semana Roja, venga la sangre obrera de 1909 y abre paso a la libertad más allá de la cárcel del fin del mundo.
              </p>

              {/* Difficulty Selector */}
              <div className="mb-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-[#e09f3e] tracking-wide">
                    Dificultad
                  </span>
                  <span className="text-[11px] text-[#cbbda9]">{activeDiff.description}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {difficultyList.map((diffId) => {
                    const cfg = DIFFICULTY_CONFIGS[diffId];
                    const selected = difficulty === diffId;
                    return (
                      <button
                        key={diffId}
                        type="button"
                        onClick={() => onSelectDifficulty(diffId)}
                        aria-pressed={selected}
                        className={`text-left px-3 py-2.5 min-h-[44px] rounded-md border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#2a1d17]/95 border-[#e09f3e] text-[#f3ece2]'
                            : 'bg-[#171310]/85 border-[#f3ece2]/15 text-[#cbbda9] hover:border-[#f3ece2]/35 hover:text-[#f3ece2]'
                        }`}
                      >
                        <div className="text-xs font-semibold leading-snug">{cfg.label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Touch Control Mode Selector (Mobile & Tablet only) */}
              {isTouchDevice && onSelectTouchMode && (
                <div className="mb-5">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-[#e09f3e] tracking-wide">
                      Controles en pantalla
                    </span>
                    <span className="text-[11px] text-[#cbbda9]">
                      {touchMode === 'buttons'
                        ? 'Stick izquierdo (camina/corre) + 3 botones grandes'
                        : 'Deslizar izquierda + tocar derecha'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTouchMode('buttons')}
                      aria-pressed={touchMode === 'buttons'}
                      className={`text-left px-3 py-2 min-h-[42px] rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                        touchMode === 'buttons'
                          ? 'bg-[#2a1d17]/95 border-[#e09f3e] text-[#f3ece2]'
                          : 'bg-[#171310]/85 border-[#f3ece2]/15 text-[#cbbda9]'
                      }`}
                    >
                      Joystick + Botones (Recomendado)
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectTouchMode('gestures')}
                      aria-pressed={touchMode === 'gestures'}
                      className={`text-left px-3 py-2 min-h-[42px] rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                        touchMode === 'gestures'
                          ? 'bg-[#2a1d17]/95 border-[#e09f3e] text-[#f3ece2]'
                          : 'bg-[#171310]/85 border-[#f3ece2]/15 text-[#cbbda9]'
                      }`}
                    >
                      Gestos libres
                    </button>
                  </div>
                </div>
              )}

              {/* Primary CTA + Historical Archive Repository */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-5">
                <button
                  type="button"
                  onClick={() => onStartAct(1)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#f3ece2] bg-[#b52222] hover:bg-[#c82828] rounded-md shadow-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e09f3e]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Iniciar Campaña</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenArchive}
                  className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-xs sm:text-sm font-semibold text-[#f3ece2] bg-[#1c1612]/95 hover:bg-[#281f19] border border-[#e09f3e]/50 hover:border-[#e09f3e] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-4 h-4 text-[#e09f3e]" />
                  <span>Archivo Histórico</span>
                  <span className="font-mono text-xs tabular-nums text-[#e09f3e]">
                    {unlockedArchiveCount}/{totalArchiveCount}
                  </span>
                </button>
                <span className="hidden sm:inline text-xs text-[#cbbda9]">Pulsa Enter para comenzar</span>
              </div>

              {/* Sequential / Replayable Act Selector — only unlocked chapters are revealed */}
              <div className="border-t border-[#f3ece2]/15 pt-4">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-medium text-[#cbbda9]">
                    Capítulos de la campaña
                  </span>
                  <span className="text-[11px] text-[#9e9081]">
                    Se habilitan al superar el capítulo previo
                  </span>
                </div>
                {(() => {
                  const visibleActs = actList.filter(
                    (id) =>
                      id === 1 ||
                      (id === 2 &&
                        (completedActs.includes(1) ||
                          completedActs.includes(2) ||
                          completedActs.includes(3))) ||
                      (id === 3 &&
                        (completedActs.includes(2) || completedActs.includes(3)))
                  );
                  return (
                    <div
                      className={`grid gap-2.5 ${
                        visibleActs.length === 1
                          ? 'grid-cols-1 sm:max-w-xs'
                          : visibleActs.length === 2
                            ? 'grid-cols-1 sm:grid-cols-2'
                            : 'grid-cols-1 sm:grid-cols-3'
                      }`}
                    >
                      {visibleActs.map((id) => {
                        const act = ACTS[id];
                        const done = completedActs.includes(id);

                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onStartAct(id)}
                            title={`${act.roman}: ${act.title}`}
                            className="text-left px-3.5 py-2.5 min-h-[44px] rounded-md border transition-colors bg-[#1a1512]/85 hover:bg-[#241d18] border-[#f3ece2]/15 hover:border-[#e09f3e]/60 cursor-pointer"
                          >
                            <div className="flex items-center justify-between text-xs mb-0.5">
                              <span className="font-semibold text-[#e09f3e]">{act.roman}</span>
                              <span className="font-mono tabular-nums text-[11px] text-[#cbbda9]">
                                {done ? 'Completado' : act.dateLabel.split(' ').pop()}
                              </span>
                            </div>
                            <div className="text-sm font-semibold truncate text-[#f3ece2]">
                              {act.title}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  );
                })()}

                {/* Bonus Chapter revealed only upon finishing Act III */}
                {(() => {
                  const extraAct = ACTS[4];
                  const extraDone = completedActs.includes(4);
                  const extraUnlocked = completedActs.includes(3) || extraDone;
                  if (!extraUnlocked) return null;
                  return (
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => onStartAct(4)}
                        title={`${extraAct.roman}: ${extraAct.title} (${extraAct.dateLabel})`}
                        className="w-full text-left px-4 py-3 min-h-[48px] rounded-md border transition-colors bg-[#221819]/90 hover:bg-[#2d1e20] border-[#e09f3e]/45 hover:border-[#e09f3e] cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[#e09f3e]">{extraAct.roman}</span>
                            <span className="text-[#9e9081]">·</span>
                            <span className="font-mono text-[11px] text-[#cbbda9]">{extraAct.dateLabel}</span>
                          </div>
                          <span className="font-mono tabular-nums text-[11px] text-[#e09f3e]">
                            {extraDone ? 'Completado' : 'Disponible'}
                          </span>
                        </div>
                        <div className="text-sm font-semibold text-[#f3ece2]">
                          {extraAct.title}
                        </div>
                      </button>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Right Column: Campaign Badges Showcase */}
            <aside
              aria-label="Insignias de campaña"
              className="bg-[#15110e]/90 border border-[#f3ece2]/15 rounded-md p-4 sm:p-5"
            >
              <div className="flex items-center justify-between border-b border-[#f3ece2]/12 pb-3 mb-3.5">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#f3ece2]">
                    Insignias de la Crónica
                  </h2>
                  <p className="text-[11px] text-[#cbbda9]">
                    Hazañas al completar actos bajo condiciones especiales
                  </p>
                </div>
                <span className="font-mono tabular-nums text-xs font-semibold text-[#e09f3e]">
                  {unlockedBadges.length}/{CAMPAIGN_BADGES.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                {CAMPAIGN_BADGES.map((badge) => {
                  const unlocked = unlockedBadges.includes(badge.id);
                  return (
                    <div
                      key={badge.id}
                      className={`flex items-start gap-2.5 p-2.5 rounded-md border transition-colors ${
                        unlocked
                          ? 'bg-[#241a15]/95 border-[#e09f3e]/65'
                          : 'bg-[#110e0c]/75 border-[#f3ece2]/10 opacity-75'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-md shrink-0 flex items-center justify-center border ${
                          unlocked
                            ? 'bg-[#b52222]/25 border-[#e09f3e]/60 text-[#e09f3e]'
                            : 'bg-[#1b1714] border-[#f3ece2]/10 text-[#86796c]'
                        }`}
                      >
                        <BadgeGlyph icon={badge.icon} unlocked={unlocked} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div
                          className={`text-xs font-semibold leading-tight ${
                            unlocked ? 'text-[#f3ece2]' : 'text-[#b5a899]'
                          }`}
                        >
                          {badge.title}
                        </div>
                        <div className="text-[11px] text-[#9e9081] leading-snug mt-0.5">
                          {badge.condition}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>
        </main>

        {/* Single Flat Control-Hint Line + Discreet Copyleft & Collection Seal */}
        <footer className="px-5 sm:px-10 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pb-4 sm:pb-5 flex items-center justify-between gap-4 text-xs text-[#cbbda9]/85">
          <span className="hidden sm:inline truncate">
            Flechas / WASD Mover · Shift Caminar/Correr · Espacio Saltar · S Agacharse · C / Ctrl Esquivar · Q / Clic Adoquín · F Golpe · E Interactuar · Esc Pausa
          </span>
          <span className="sm:hidden text-[11px] truncate">
            Controles táctiles adaptados en partida
          </span>
          <div className="flex items-center gap-3 shrink-0">
            {onOpenCopyleft && (
              <button
                type="button"
                onClick={onOpenCopyleft}
                className="text-[11px] font-medium text-[#cbbda9]/90 hover:text-[#e09f3e] underline decoration-[#f3ece2]/25 underline-offset-4 transition-colors cursor-pointer whitespace-nowrap py-1"
              >
                Software libre · GPLv3
              </button>
            )}
            <SoberaniaSeal size="md" />
          </div>
        </footer>
      </div>
    </div>
  );
}
