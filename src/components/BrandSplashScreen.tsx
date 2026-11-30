import { useCallback, useEffect, useRef, useState } from 'react';

interface BrandSplashScreenProps {
  onComplete: () => void;
}

const SPLASH_HOLD_MS = 4500;
const SPLASH_FADE_OUT_MS = 550;
const SKIP_FADE_OUT_MS = 180;
const LOGO_SRC = '/assets/aistudio/Logo_Soberan_a_Videojuegos_c4ce98af.jpg';

export function BrandSplashScreen({ onComplete }: BrandSplashScreenProps) {
  const [phase, setPhase] = useState<'enter' | 'visible' | 'exit'>('enter');
  const [imgFailed, setImgFailed] = useState(false);
  const completedRef = useRef(false);
  const exitStartedRef = useRef(false);
  const finishTimerRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finalize = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current();
  }, []);

  const startExit = useCallback(
    (fast: boolean) => {
      if (exitStartedRef.current) return;
      exitStartedRef.current = true;
      setPhase('exit');
      if (finishTimerRef.current !== null) {
        window.clearTimeout(finishTimerRef.current);
      }
      finishTimerRef.current = window.setTimeout(
        finalize,
        fast ? SKIP_FADE_OUT_MS : SPLASH_FADE_OUT_MS
      );
    },
    [finalize]
  );

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setPhase('visible');
    });

    const holdTimer = window.setTimeout(() => {
      startExit(false);
    }, SPLASH_HOLD_MS);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      startExit(true);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(holdTimer);
      if (finishTimerRef.current !== null) {
        window.clearTimeout(finishTimerRef.current);
      }
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [startExit]);

  const isVisible = phase === 'visible';
  const isExiting = phase === 'exit';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#120f0d] select-none overflow-hidden"
      role="region"
      aria-label="Presentación de Soberanía Videojuegos"
    >
      <div
        onClick={() => startExit(true)}
        className={`relative w-full h-full flex items-center justify-center bg-[#ebe1cc] cursor-pointer transition-opacity motion-reduce:transition-none ${
          isExiting
            ? 'duration-500 ease-out opacity-0'
            : isVisible
              ? 'duration-700 ease-out opacity-100'
              : 'duration-700 ease-out opacity-0'
        }`}
      >
        {/* Seamless ambient paper fill so any aspect ratio blends naturally */}
        {!imgFailed && (
          <img
            src={LOGO_SRC}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-md opacity-95 pointer-events-none"
          />
        )}

        {/* Subtle warm-to-dark radial vignette at edges */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at center, transparent 52%, rgba(18, 15, 13, 0.28) 100%)',
          }}
        />

        {/* Crisp centered Soberanía emblem */}
        <div
          className={`relative z-10 w-full h-full flex items-center justify-center px-4 sm:px-8 transition-transform duration-1000 ease-out motion-reduce:transition-none motion-reduce:scale-100 ${
            isVisible ? 'scale-100' : 'scale-[1.02]'
          }`}
        >
          {!imgFailed ? (
            <img
              src={LOGO_SRC}
              alt="Soberanía Videojuegos"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="max-w-full max-h-full w-auto h-auto object-contain pointer-events-none"
            />
          ) : (
            <div className="text-center px-6">
              <div className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#7c1d18]">
                SOBERANÍA
              </div>
            </div>
          )}
        </div>

        {/* Quiet editorial attribution & skip cue anchored in bottom parchment margin */}
        <div className="absolute inset-x-0 bottom-6 sm:bottom-9 z-20 flex flex-col items-center gap-2 px-4 pointer-events-none">
          <div className="flex items-center gap-3 text-xs sm:text-sm font-display italic text-[#5a221c]/85 tracking-wide">
            <span className="h-px w-6 bg-[#7c1d18]/35" aria-hidden="true" />
            <span>Presenta</span>
            <span className="h-px w-6 bg-[#7c1d18]/35" aria-hidden="true" />
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              startExit(true);
            }}
            className="pointer-events-auto min-h-[44px] px-4 py-2 text-[11px] sm:text-xs font-medium text-[#5a221c]/65 hover:text-[#5a221c] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c1d18] rounded-md"
          >
            Toca o pulsa una tecla para saltar
          </button>
        </div>
      </div>
    </div>
  );
}
