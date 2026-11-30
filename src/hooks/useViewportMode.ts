import { useCallback, useEffect, useState } from 'react';

export interface ViewportModeState {
  width: number;
  height: number;
  isTouchDevice: boolean;
  isLandscape: boolean;
  isPhone: boolean;
  isPhonePortrait: boolean;
  isCompactLandscape: boolean;
  fullscreenSupported: boolean;
  isFullscreen: boolean;
  enterFullscreenLandscape: () => Promise<boolean>;
  toggleFullscreen: () => Promise<void>;
}

function detectTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0
  );
}

function isFullscreenSupported(): boolean {
  if (typeof document === 'undefined') return false;
  const doc = document as Document & { webkitFullscreenEnabled?: boolean };
  return Boolean(doc.fullscreenEnabled || doc.webkitFullscreenEnabled);
}

function getFullscreenElement(): Element | null {
  if (typeof document === 'undefined') return null;
  const doc = document as Document & { webkitFullscreenElement?: Element | null };
  return doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
}

export function useViewportMode(): ViewportModeState {
  const [size, setSize] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 720,
  }));
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(detectTouchDevice);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() => Boolean(getFullscreenElement()));

  useEffect(() => {
    const updateSize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    const updateFullscreen = () => {
      setIsFullscreen(Boolean(getFullscreenElement()));
    };

    const onTouch = () => setIsTouchDevice(true);

    window.addEventListener('resize', updateSize);
    window.addEventListener('orientationchange', updateSize);
    window.addEventListener('touchstart', onTouch, { passive: true, once: true });
    document.addEventListener('fullscreenchange', updateFullscreen);
    document.addEventListener('webkitfullscreenchange', updateFullscreen);

    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('orientationchange', updateSize);
      window.removeEventListener('touchstart', onTouch);
      document.removeEventListener('fullscreenchange', updateFullscreen);
      document.removeEventListener('webkitfullscreenchange', updateFullscreen);
    };
  }, []);

  const isLandscape = size.width > size.height;
  const minDim = Math.min(size.width, size.height);
  // Smartphones have short side < 600 CSS px; tablets (iPad Mini >= 744, Android >= 600) are excluded
  const isPhone = isTouchDevice && minDim < 600;
  const isPhonePortrait = isPhone && !isLandscape;
  const isCompactLandscape = isTouchDevice && isLandscape && size.height <= 520;
  const fullscreenSupported = isFullscreenSupported();

  const enterFullscreenLandscape = useCallback(async (): Promise<boolean> => {
    const rootEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    try {
      if (!getFullscreenElement()) {
        if (rootEl.requestFullscreen) {
          await rootEl.requestFullscreen();
        } else if (rootEl.webkitRequestFullscreen) {
          await rootEl.webkitRequestFullscreen();
        }
      }
    } catch {
      // Fullscreen may be blocked by browser/iframe policies
    }

    let locked = false;
    try {
      const orientation = screen.orientation as ScreenOrientation & {
        lock?: (mode: 'landscape' | 'portrait' | 'any') => Promise<void>;
      };
      if (orientation && typeof orientation.lock === 'function') {
        await orientation.lock('landscape');
        locked = true;
      }
    } catch {
      // iOS Safari and non-fullscreen contexts reject orientation.lock
    }

    return locked;
  }, []);

  const toggleFullscreen = useCallback(async (): Promise<void> => {
    const doc = document as Document & {
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    const rootEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    if (getFullscreenElement()) {
      try {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      } catch {
        // Ignore exit errors
      }
      return;
    }

    try {
      if (rootEl.requestFullscreen) {
        await rootEl.requestFullscreen();
      } else if (rootEl.webkitRequestFullscreen) {
        await rootEl.webkitRequestFullscreen();
      }
      if (isPhone) {
        const orientation = screen.orientation as ScreenOrientation & {
          lock?: (mode: 'landscape') => Promise<void>;
        };
        if (orientation && typeof orientation.lock === 'function') {
          await orientation.lock('landscape');
        }
      }
    } catch {
      // Ignore fullscreen/lock rejections
    }
  }, [isPhone]);

  return {
    width: size.width,
    height: size.height,
    isTouchDevice,
    isLandscape,
    isPhone,
    isPhonePortrait,
    isCompactLandscape,
    fullscreenSupported,
    isFullscreen,
    enterFullscreenLandscape,
    toggleFullscreen,
  };
}
