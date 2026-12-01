import { useEffect } from 'react';
import { HISTORICAL_EPILOGUE } from '../game/pamphlets';
import { ActDefinition, BadgeId, CAMPAIGN_BADGES, DilemmaDef } from '../game/types';
import { SoberaniaSeal } from './SoberaniaSeal';
import { BadgeGlyph } from './TitleScreen';

interface IntroActModalProps {
  act: ActDefinition;
  difficultyLabel: string;
  onBegin: () => void;
  onBackTitle: () => void;
}

export function IntroActModal({ act, difficultyLabel, onBegin, onBackTitle }: IntroActModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        onBegin();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBegin]);

  return (
    <div className="fixed inset-0 z-40 bg-[#0d0b0a]/90 flex items-center justify-center p-3 sm:p-6">
      <div className="max-w-xl w-full max-h-[92dvh] overflow-y-auto bg-[#171310] border border-[#f3ece2]/20 rounded-md p-5 sm:p-9 [@media(max-height:500px)]:p-4 shadow-2xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#e09f3e] font-semibold mb-2">
          <span>{act.roman}</span>
          <span aria-hidden="true">·</span>
          <span>{act.dateLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#cbbda9] font-normal">{act.locationLabel}</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#f3ece2] mb-2">
          {act.title}
        </h1>
        <p className="text-sm text-[#e09f3e] mb-5">{act.subtitle}</p>

        <p className="text-sm sm:text-base text-[#ddd1c1] leading-relaxed mb-5">
          {act.historicalBrief}
        </p>

        <div className="border-t border-[#f3ece2]/12 pt-4 mb-6 space-y-2">
          <div>
            <div className="text-xs font-semibold text-[#cbbda9] mb-1">Objetivo del acto</div>
            <p className="text-sm text-[#f3ece2]">{act.objectiveSummary}</p>
          </div>
          <div className="text-xs text-[#cbbda9]">
            Dificultad: <span className="text-[#e09f3e] font-medium">{difficultyLabel}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackTitle}
            className="px-4 py-2.5 min-h-[42px] text-xs font-medium text-[#cbbda9] hover:text-[#f3ece2] border border-[#f3ece2]/15 rounded-md cursor-pointer"
          >
            Volver al título
          </button>
          <button
            type="button"
            onClick={onBegin}
            className="px-6 py-2.5 min-h-[42px] text-sm font-semibold text-[#f3ece2] bg-[#b52222] hover:bg-[#c82828] rounded-md transition-colors cursor-pointer"
          >
            Comenzar {act.roman}
          </button>
        </div>
      </div>
    </div>
  );
}

interface PauseModalProps {
  actTitle: string;
  unlockedPamphletCount: number;
  totalPamphletCount: number;
  isTouchDevice?: boolean;
  touchMode?: 'gestures' | 'buttons';
  onToggleTouchMode?: () => void;
  onResume: () => void;
  onOpenJournal: () => void;
  onRetryCheckpoint: () => void;
  onRestartAct: () => void;
  onBackTitle: () => void;
}

export function PauseModal({
  actTitle,
  unlockedPamphletCount,
  totalPamphletCount,
  isTouchDevice = false,
  touchMode = 'gestures',
  onToggleTouchMode,
  onResume,
  onOpenJournal,
  onRetryCheckpoint,
  onRestartAct,
  onBackTitle,
}: PauseModalProps) {
  return (
    <div className="fixed inset-0 z-40 bg-[#0d0b0a]/85 flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-sm w-full max-h-[92dvh] overflow-y-auto bg-[#171310] border border-[#f3ece2]/20 rounded-md p-5 sm:p-6 shadow-2xl">
        <div className="text-xs text-[#e09f3e] mb-1">{actTitle}</div>
        <h2 className="font-display text-2xl font-bold text-[#f3ece2] mb-5">Juego en pausa</h2>
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onResume}
            className="w-full py-2.5 min-h-[42px] text-sm font-semibold text-[#f3ece2] bg-[#b52222] hover:bg-[#c82828] rounded-md cursor-pointer"
          >
            Reanudar
          </button>
          <button
            type="button"
            onClick={onOpenJournal}
            className="w-full py-2.5 min-h-[42px] px-3 text-sm font-semibold text-[#f3ece2] bg-[#261d17] hover:bg-[#32261e] border border-[#e09f3e]/55 rounded-md cursor-pointer flex items-center justify-between"
          >
            <span>Diario histórico</span>
            <span className="font-mono text-xs tabular-nums text-[#e09f3e]">
              {unlockedPamphletCount}/{totalPamphletCount} notas
            </span>
          </button>
          {isTouchDevice && onToggleTouchMode && (
            <button
              type="button"
              onClick={onToggleTouchMode}
              className="w-full py-2.5 min-h-[42px] px-3 text-xs sm:text-sm font-medium text-[#f3ece2] bg-[#201a16] hover:bg-[#2b221d] border border-[#f3ece2]/18 rounded-md cursor-pointer flex items-center justify-between gap-2"
            >
              <span>Controles táctiles</span>
              <span className="font-semibold text-[#e09f3e]">
                {touchMode === 'gestures' ? 'Gestos libres' : 'Joystick y botones'}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={onRetryCheckpoint}
            className="w-full py-2.5 min-h-[42px] text-sm font-medium text-[#f3ece2] bg-[#241e1a] hover:bg-[#2f2722] border border-[#f3ece2]/15 rounded-md cursor-pointer"
          >
            Volver al punto de control
          </button>
          <button
            type="button"
            onClick={onRestartAct}
            className="w-full py-2.5 min-h-[42px] text-sm font-medium text-[#f3ece2] bg-[#241e1a] hover:bg-[#2f2722] border border-[#f3ece2]/15 rounded-md cursor-pointer"
          >
            Reiniciar acto completo
          </button>
          <button
            type="button"
            onClick={onBackTitle}
            className="w-full py-2.5 min-h-[42px] text-sm font-medium text-[#cbbda9] hover:text-[#f3ece2] border border-[#f3ece2]/12 rounded-md cursor-pointer"
          >
            Salir al menú principal
          </button>
        </div>
        <div className="mt-4 pt-3 border-t border-[#f3ece2]/10 flex justify-center">
          <SoberaniaSeal />
        </div>
      </div>
    </div>
  );
}

interface GameOverModalProps {
  actId: number;
  sceneName: string;
  onRetryCheckpoint: () => void;
  onRestartAct: () => void;
  onBackTitle: () => void;
}

export function GameOverModal({
  actId,
  sceneName,
  onRetryCheckpoint,
  onRestartAct,
  onBackTitle,
}: GameOverModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        onRetryCheckpoint();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onRetryCheckpoint]);

  const title =
    actId === 4
      ? 'Cercada por la Liga y la policía'
      : actId === 3
        ? 'Interceptado en el penal austral'
        : actId === 2
          ? 'Cercado en Recoleta'
          : 'Derribado en la represión';

  return (
    <div className="fixed inset-0 z-40 bg-[#0d0b0a]/88 flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-md w-full max-h-[92dvh] overflow-y-auto bg-[#171310] border border-[#c82828]/50 rounded-md p-5 sm:p-7 shadow-2xl">
        <div className="text-xs text-[#c82828] font-semibold mb-1">
          Escena: {sceneName}
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3ece2] mb-2">
          {title}
        </h2>
        <p className="text-sm text-[#d4c8b6] leading-relaxed mb-6">
          Puedes reintentar inmediatamente desde el último punto de control de la escena.
        </p>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onRetryCheckpoint}
            className="w-full py-2.5 min-h-[44px] text-sm font-semibold text-[#f3ece2] bg-[#b52222] hover:bg-[#c82828] rounded-md cursor-pointer"
          >
            Reintentar desde punto de control
          </button>
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={onRestartAct}
              className="flex-1 py-2.5 min-h-[40px] text-xs font-medium text-[#f3ece2] bg-[#241e1a] border border-[#f3ece2]/15 rounded-md cursor-pointer"
            >
              Reiniciar acto
            </button>
            <button
              type="button"
              onClick={onBackTitle}
              className="flex-1 py-2.5 min-h-[40px] text-xs font-medium text-[#cbbda9] border border-[#f3ece2]/12 rounded-md cursor-pointer"
            >
              Menú principal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function NewlyUnlockedBadgesBlock({ badgeIds }: { badgeIds: BadgeId[] }) {
  if (badgeIds.length === 0) return null;
  const defs = CAMPAIGN_BADGES.filter((b) => badgeIds.includes(b.id));
  return (
    <div className="mb-5 border border-[#e09f3e]/45 bg-[#201712] rounded-md p-3.5">
      <div className="text-xs font-semibold text-[#e09f3e] mb-2">
        Insignias desbloqueadas
      </div>
      <div className="space-y-2">
        {defs.map((b) => (
          <div key={b.id} className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-[#b52222]/25 border border-[#e09f3e]/50 flex items-center justify-center text-[#e09f3e] shrink-0">
              <BadgeGlyph icon={b.icon} unlocked className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#f3ece2]">{b.title}</div>
              <div className="text-[11px] text-[#cbbda9]">{b.condition}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ActCompleteModalProps {
  act: ActDefinition;
  elapsedSeconds: number;
  rescuedCount: number;
  checkpointsUsed: number;
  wasDetected: boolean;
  dilemmaOutcome?: string;
  newlyUnlockedBadges: BadgeId[];
  onNextAct: () => void;
  onBackTitle: () => void;
}

export function DilemmaModal({
  dilemma,
  onChoose,
}: {
  dilemma: DilemmaDef;
  onChoose: (choiceId: string) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '1') {
        e.preventDefault();
        onChoose(dilemma.choices[0].id);
      } else if (e.key === '2') {
        e.preventDefault();
        onChoose(dilemma.choices[1].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dilemma, onChoose]);

  return (
    <div className="fixed inset-0 z-40 bg-[#0d0b0a]/90 flex items-center justify-center p-3 sm:p-6">
      <div className="max-w-xl w-full max-h-[92dvh] overflow-y-auto bg-[#171310] border border-[#e09f3e]/50 rounded-md p-5 sm:p-8 [@media(max-height:500px)]:p-4 shadow-2xl">
        <div className="text-xs font-semibold text-[#e09f3e] mb-1.5">
          {dilemma.actLabel} · Encrucijada histórica
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3ece2] mb-3">
          {dilemma.title}
        </h2>
        <p className="text-sm sm:text-base text-[#ddd1c1] leading-relaxed mb-5">
          {dilemma.context}
        </p>

        <div className="flex flex-col gap-3">
          {dilemma.choices.map((choice, idx) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => onChoose(choice.id)}
              className="w-full text-left bg-[#211b17] hover:bg-[#2c221c] border border-[#f3ece2]/20 hover:border-[#e09f3e]/70 rounded-md p-4 transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-display text-base sm:text-lg font-bold text-[#f3ece2] group-hover:text-[#e09f3e] transition-colors">
                  {idx + 1}. {choice.label}
                </span>
                <span className="text-[11px] font-mono text-[#cbbda9] shrink-0">
                  Tecla {idx + 1}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#d4c8b6] leading-relaxed mb-2">
                {choice.summary}
              </p>
              <div className="text-xs font-medium text-[#e09f3e]">
                {choice.consequenceHint}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ActCompleteModal({
  act,
  elapsedSeconds,
  rescuedCount,
  checkpointsUsed,
  wasDetected,
  dilemmaOutcome,
  newlyUnlockedBadges,
  onNextAct,
  onBackTitle,
}: ActCompleteModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON') return;
        e.preventDefault();
        onNextAct();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onNextAct]);

  return (
    <div className="fixed inset-0 z-40 bg-[#0d0b0a]/90 flex items-center justify-center p-3 sm:p-6">
      <div className="max-w-md w-full max-h-[92dvh] overflow-y-auto bg-[#171310] border border-[#e09f3e]/40 rounded-md p-5 sm:p-7 [@media(max-height:500px)]:p-4 shadow-2xl">
        <div className="text-xs font-semibold text-[#e09f3e] mb-1">
          {act.roman} completado · {act.dateLabel}
        </div>
        <h2 className="font-display text-3xl font-bold text-[#f3ece2] mb-3">
          {act.title}
        </h2>

        <div className="grid grid-cols-3 gap-3 border-y border-[#f3ece2]/12 py-4 my-4 text-sm">
          <div>
            <div className="text-xs text-[#cbbda9]">Tiempo</div>
            <div className="font-mono tabular-nums text-base font-semibold text-[#f3ece2]">
              {elapsedSeconds}s
            </div>
          </div>
          {act.id === 1 ? (
            <div>
              <div className="text-xs text-[#cbbda9]">Auxiliados</div>
              <div className="font-mono tabular-nums text-base font-semibold text-[#f3ece2]">
                {rescuedCount}/3
              </div>
            </div>
          ) : act.id === 4 ? (
            <div>
              <div className="text-xs text-[#cbbda9]">Adhesiones</div>
              <div className="font-mono tabular-nums text-base font-semibold text-[#f3ece2]">
                {rescuedCount}/3
              </div>
            </div>
          ) : (
            <div>
              <div className="text-xs text-[#cbbda9]">Reintentos</div>
              <div className="font-mono tabular-nums text-base font-semibold text-[#f3ece2]">
                {checkpointsUsed}
              </div>
            </div>
          )}
          <div>
            <div className="text-xs text-[#cbbda9]">Sigilo</div>
            <div className="text-sm font-semibold text-[#f3ece2]">
              {wasDetected ? 'Detectado' : 'Sin alertas'}
            </div>
          </div>
        </div>

        {act.id === 4 && (
          <p className="text-xs sm:text-sm text-[#ddd1c1] bg-[#201914] border border-[#e09f3e]/25 rounded-md px-3.5 py-2.5 mb-4 leading-relaxed">
            La convergencia de la FORA, los grupos libertarios junto a Salvadora Medina Onrubia, el Partido Socialista y el Partido Comunista conquistó el indulto presidencial del 14 de abril de 1930.
          </p>
        )}

        {dilemmaOutcome && (
          <p className="text-xs text-[#ddd1c1] bg-[#201914] border border-[#f3ece2]/12 rounded-md px-3 py-2 mb-4">
            <span className="text-[#e09f3e] font-semibold">Decisión en escena: </span>
            {dilemmaOutcome}
          </p>
        )}

        <NewlyUnlockedBadgesBlock badgeIds={newlyUnlockedBadges} />

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackTitle}
            className="px-4 py-2.5 min-h-[42px] text-xs font-medium text-[#cbbda9] border border-[#f3ece2]/15 rounded-md cursor-pointer"
          >
            Menú principal
          </button>
          <button
            type="button"
            onClick={onNextAct}
            className="px-6 py-2.5 min-h-[42px] text-sm font-semibold text-[#f3ece2] bg-[#b52222] hover:bg-[#c82828] rounded-md cursor-pointer"
          >
            {act.id === 4 ? 'Rejugar Acto Extra' : `Continuar al Acto ${act.id === 1 ? 'II' : 'III'}`}
          </button>
        </div>
      </div>
    </div>
  );
}

interface VictoryModalProps {
  elapsedSeconds: number;
  checkpointsUsed: number;
  wasDetected: boolean;
  dilemmaOutcome?: string;
  newlyUnlockedBadges: BadgeId[];
  onPlayExtraAct: () => void;
  onPlayAgain: () => void;
  onBackTitle: () => void;
}

export function VictoryModal({
  elapsedSeconds,
  checkpointsUsed,
  wasDetected,
  dilemmaOutcome,
  newlyUnlockedBadges,
  onPlayExtraAct,
  onPlayAgain,
  onBackTitle,
}: VictoryModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON') return;
        e.preventDefault();
        onPlayExtraAct();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onPlayExtraAct]);

  return (
    <div className="fixed inset-0 z-40 bg-[#0b1118]/92 flex items-center justify-center p-3 sm:p-6">
      <div className="max-w-2xl w-full max-h-[92dvh] overflow-y-auto bg-[#131b24] border border-[#e09f3e]/45 rounded-md p-5 sm:p-8 [@media(max-height:500px)]:p-4 shadow-2xl">
        <div className="text-xs font-semibold text-[#e09f3e] mb-2">
          {HISTORICAL_EPILOGUE.subtitle}
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f3ece2] mb-3">
          {HISTORICAL_EPILOGUE.title}
        </h2>
        <p className="text-sm sm:text-base text-[#d5e0ec] leading-relaxed mb-4">
          {HISTORICAL_EPILOGUE.intro}
        </p>

        {dilemmaOutcome && (
          <p className="text-xs text-[#ddd1c1] bg-[#19232e] border border-[#f3ece2]/12 rounded-md px-3 py-2 mb-4">
            <span className="text-[#e09f3e] font-semibold">Decisión en escena: </span>
            {dilemmaOutcome}
          </p>
        )}

        <div className="bg-[#0e151d] border border-[#e09f3e]/25 rounded-md p-4 mb-5 space-y-2.5 text-xs sm:text-sm text-[#c7d5e4] leading-relaxed">
          <div className="font-display text-sm sm:text-base font-bold text-[#e09f3e]">
            Lo que ocurrió después (1918–1956)
          </div>
          {HISTORICAL_EPILOGUE.sections.map((sec) => (
            <p key={sec.period}>
              <span className="font-semibold text-[#f3ece2]">{sec.period}:</span>{' '}
              {sec.text}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 border-y border-[#f3ece2]/12 py-4 mb-5">
          <div>
            <div className="text-xs text-[#9eb2c7]">Duración Acto III</div>
            <div className="font-mono tabular-nums text-lg font-semibold text-[#f3ece2]">
              {elapsedSeconds}s
            </div>
          </div>
          <div>
            <div className="text-xs text-[#9eb2c7]">Reintentos</div>
            <div className="font-mono tabular-nums text-lg font-semibold text-[#f3ece2]">
              {checkpointsUsed}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#9eb2c7]">Sigilo</div>
            <div className="text-sm font-semibold text-[#f3ece2]">
              {wasDetected ? 'Detectado' : 'Sin alertas'}
            </div>
          </div>
        </div>

        <NewlyUnlockedBadgesBlock badgeIds={newlyUnlockedBadges} />

        <div className="mb-5 border border-[#e09f3e]/50 bg-[#1c1614] rounded-md p-3.5">
          <div className="text-xs font-semibold text-[#e09f3e] mb-1">
            Capítulo adicional desbloqueado
          </div>
          <p className="text-xs sm:text-sm text-[#e4d9ca] leading-relaxed">
            Ahora podés jugar el <strong className="text-[#f3ece2]">Acto extra: Campaña por la liberación (1920–1930)</strong>, también disponible desde el menú principal.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onBackTitle}
            className="px-4 py-2.5 min-h-[42px] text-xs font-medium text-[#cbd7e4] border border-[#f3ece2]/15 rounded-md cursor-pointer"
          >
            Volver al título
          </button>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onPlayAgain}
              className="px-4 py-2.5 min-h-[42px] text-xs font-medium text-[#f3ece2] bg-[#1e2936] hover:bg-[#273546] border border-[#f3ece2]/20 rounded-md cursor-pointer"
            >
              Rejugar desde Acto I
            </button>
            <button
              type="button"
              onClick={onPlayExtraAct}
              className="px-5 py-2.5 min-h-[42px] text-sm font-semibold text-[#f3ece2] bg-[#b52222] hover:bg-[#c82828] rounded-md cursor-pointer"
            >
              Jugar Acto extra
            </button>
          </div>
        </div>

        <div className="mt-5 pt-3.5 border-t border-[#f3ece2]/10 flex justify-center">
          <SoberaniaSeal />
        </div>
      </div>
    </div>
  );
}
