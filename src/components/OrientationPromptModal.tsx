import { useState } from 'react';
import { Maximize2, Smartphone } from 'lucide-react';

interface OrientationPromptModalProps {
  fullscreenSupported: boolean;
  onEnterFullscreenLandscape: () => Promise<boolean>;
  onDismissPortrait: () => void;
}

export function OrientationPromptModal({
  fullscreenSupported,
  onEnterFullscreenLandscape,
  onDismissPortrait,
}: OrientationPromptModalProps) {
  const [manualRotateHint, setManualRotateHint] = useState(false);

  const handleFullscreenRotate = async () => {
    const locked = await onEnterFullscreenLandscape();
    if (!locked) {
      setManualRotateHint(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0d0b0a]/92 flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="orientation-prompt-title"
    >
      <div className="max-w-sm w-full bg-[#171310] border border-[#e09f3e]/45 rounded-md p-6 shadow-2xl text-center">
        <div className="mx-auto mb-4 w-16 h-16 rounded-md bg-[#221b17] border border-[#e09f3e]/35 flex items-center justify-center text-[#e09f3e]">
          <div className="relative flex items-center justify-center">
            <Smartphone className="w-8 h-8 rotate-90 transition-transform" />
          </div>
        </div>

        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#e09f3e] mb-1">
          Recomendación para móvil
        </div>

        <h2
          id="orientation-prompt-title"
          className="font-display text-2xl font-bold text-[#f3ece2] mb-2.5 leading-tight"
        >
          Mejor experiencia en horizontal
        </h2>

        <p className="text-sm text-[#d4c8b6] leading-relaxed mb-5">
          Girá el teléfono de costado para ver más escenario, anticipar a los guardias y usar los controles táctiles con comodidad. También podés jugar en vertical si lo preferís.
        </p>

        {manualRotateHint && (
          <div className="mb-4 text-xs text-[#f0d8a8] bg-[#241b14] border border-[#e09f3e]/40 rounded-md px-3 py-2 leading-relaxed">
            Tu navegador requiere que gires el teléfono manualmente a horizontal (asegurate de tener desbloqueada la rotación).
          </div>
        )}

        <div className="flex flex-col gap-2.5">
          {fullscreenSupported && (
            <button
              type="button"
              onClick={handleFullscreenRotate}
              className="w-full py-2.5 min-h-[44px] px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#f3ece2] bg-[#b52222] hover:bg-[#c82828] rounded-md transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4 shrink-0" />
              <span>Pantalla completa y girar</span>
            </button>
          )}

          <button
            type="button"
            onClick={onDismissPortrait}
            className={`w-full py-2.5 min-h-[44px] px-4 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              fullscreenSupported
                ? 'text-[#f3ece2] bg-[#241e1a] hover:bg-[#2f2722] border border-[#f3ece2]/20'
                : 'text-[#f3ece2] bg-[#b52222] hover:bg-[#c82828]'
            }`}
          >
            Jugar igual en vertical
          </button>
        </div>
      </div>
    </div>
  );
}
