import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Camera, Check, Copy, Download, Image as ImageIcon, Layers, Upload } from 'lucide-react';
import { ACTS } from '../game/acts';
import { GameEngine, ShowcaseSceneOptions } from '../game/engine';
import { ActId } from '../game/types';

interface FlyerStudioProps {
  onClose: () => void;
}

type FlyerMode = 'cover' | 'gameplay';
type FlyerFormatId = 'ig_4_5' | 'ig_story_9_16' | 'square_1_1' | 'x_16_9';
type GameplaySceneId = 'act1_lorea' | 'act2_callao' | 'act3_ushuaia' | 'custom';

interface FormatSpec {
  id: FlyerFormatId;
  label: string;
  platformHint: string;
  width: number;
  height: number;
  coverFilename: string;
  gameplayFilenamePrefix: string;
  cropFocusX?: number;
  cropFocusY: number;
}

interface GameplayPreset {
  id: Exclude<GameplaySceneId, 'custom'>;
  actId: ActId;
  tabLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  scene: ShowcaseSceneOptions;
}

const FORMATS: FormatSpec[] = [
  {
    id: 'ig_4_5',
    label: 'Instagram Feed / Carrusel (4:5)',
    platformHint: '1080 × 1350 px · Ideal IG y feed X',
    width: 1080,
    height: 1350,
    coverFilename: 'flyer_1_portada_simon_radowitzky_4x5.png',
    gameplayFilenamePrefix: 'flyer_gameplay_4x5',
    cropFocusY: 0.5,
  },
  {
    id: 'ig_story_9_16',
    label: 'Instagram Historia / Reel (9:16)',
    platformHint: '1080 × 1920 px · Vertical con zona segura',
    width: 1080,
    height: 1920,
    coverFilename: 'flyer_1_portada_simon_radowitzky_historia_9x16.png',
    gameplayFilenamePrefix: 'flyer_gameplay_historia_9x16',
    cropFocusX: 0.24,
    cropFocusY: 0.5,
  },
  {
    id: 'square_1_1',
    label: 'Cuadrado IG / X (1:1)',
    platformHint: '1080 × 1080 px · Universal IG y X',
    width: 1080,
    height: 1080,
    coverFilename: 'flyer_1_portada_simon_radowitzky_1x1.png',
    gameplayFilenamePrefix: 'flyer_gameplay_1x1',
    cropFocusY: 0.54,
  },
  {
    id: 'x_16_9',
    label: 'X / Banner (16:9)',
    platformHint: '1600 × 900 px · Apaisado X / web',
    width: 1600,
    height: 900,
    coverFilename: 'flyer_1_portada_simon_radowitzky_x_16x9.png',
    gameplayFilenamePrefix: 'flyer_gameplay_16x9',
    cropFocusY: 0.42,
  },
];

const GAMEPLAY_PRESETS: GameplayPreset[] = [
  {
    id: 'act1_lorea',
    actId: 1,
    tabLabel: 'Acto I · Plaza Lorea',
    kicker: 'BUENOS AIRES · 1909',
    title: 'Barricadas en Plaza Lorea',
    subtitle: 'Reagrupá a la columna obrera y resistí entre tejados y adoquines.',
    scene: {
      px: 590,
      py: 445 - 62,
      camX: 140,
      facing: 1,
      moveState: 'run',
      paceMode: 'run',
      rallyNearbyAllies: true,
    },
  },
  {
    id: 'act2_callao',
    actId: 2,
    tabLabel: 'Acto II · Callao y Quintana',
    kicker: 'RECOLETA · 1909',
    title: 'Sigilo a plena luz del día',
    subtitle: 'Infiltrate entre quioscos, balcones y la escolta en Recoleta.',
    scene: {
      px: 3890,
      py: 485 - 36,
      camX: 3540,
      facing: 1,
      crouching: true,
      moveState: 'crouch',
      hasBomb: true,
      carriageX: 4180,
      carriageDir: -1,
      rallyNearbyAllies: true,
    },
  },
  {
    id: 'act3_ushuaia',
    actId: 3,
    tabLabel: 'Acto III · Ushuaia',
    kicker: 'TIERRA DEL FUEGO · 1918',
    title: 'La fuga del fin del mundo',
    subtitle: 'Escapá de los reflectores y el frío austral rumbo al Canal Beagle.',
    scene: {
      px: 1965,
      py: 430 - 36,
      camX: 1660,
      facing: 1,
      crouching: true,
      moveState: 'crouch',
      searchlightTime: 0.45,
      rallyNearbyAllies: true,
      warmth: 82,
    },
  },
];

const ART_URL = '/src/assets/images/flyer_simon_espaldas_1796073375898.jpg';
const ISOTIPO_URL = '/assets/aistudio/Isotipo_Soberan_a_PNG_706313eb.png';

const IG_COPY = `Buenos Aires, 1909. La Semana Roja, la cárcel del fin del mundo y la lucha por la libertad de Simón Radowitzky.

Deslizá para ver imágenes reales del juego: ya podés jugar gratis a Simón Radowitzky: Justicia obrera y libertad, un juego 2D de plataformas, sigilo y memoria histórica.

Directo desde el navegador, en PC o celular (con controles táctiles adaptados).

Jugá acá: simonradowitzky.soberaniavideojuegos.workers.dev
Una producción de Soberanía Videojuegos.`;

const X_COPY = `Ya salió Simón Radowitzky: Justicia obrera y libertad.

Un juego 2D gratuito de plataformas, sigilo y memoria histórica: de la Semana Roja de 1909 a la fuga de Ushuaia. Directo en el navegador, en PC o celular.

Jugá gratis: https://simonradowitzky.soberaniavideojuegos.workers.dev`;

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

async function captureEngineShot(preset: GameplayPreset): Promise<HTMLCanvasElement> {
  const offscreen = document.createElement('canvas');
  offscreen.width = 1280;
  offscreen.height = 720;

  const engine = new GameEngine(offscreen, ACTS[preset.actId], 'moderate', {
    onHudUpdate: () => {},
    onTriggerDialogue: () => {},
    onActComplete: () => {},
    onGameOver: () => {},
  });

  try {
    await engine.renderShowcaseScene(preset.scene);
  } finally {
    engine.destroy();
  }

  return offscreen;
}

function drawIsotypeTopRight(
  ctx: CanvasRenderingContext2D,
  W: number,
  isoImg: HTMLImageElement | null,
  size: number,
  padX: number,
  padY = padX
): void {
  if (!isoImg) return;
  const isoX = W - padX - size;
  const isoY = padY;
  ctx.save();
  ctx.filter = 'brightness(2.05) contrast(1.05) saturate(0.8)';
  ctx.globalAlpha = 0.85;
  ctx.drawImage(isoImg, 158, 152, 670, 670, isoX, isoY, size, size);
  ctx.restore();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];
  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines.slice(0, 2);
}

function drawCoverFlyerToCanvas(
  canvas: HTMLCanvasElement,
  format: FormatSpec,
  artImg: HTMLImageElement,
  isoImg: HTMLImageElement | null
): void {
  const { width: W, height: H, cropFocusX = 0.5, cropFocusY } = format;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#120f0d';
  ctx.fillRect(0, 0, W, H);

  // Aspect-fill (cover) illustration
  const scale = Math.max(W / artImg.width, H / artImg.height);
  const drawW = artImg.width * scale;
  const drawH = artImg.height * scale;
  const dx = (W - drawW) * cropFocusX;
  const dy = (H - drawH) * cropFocusY;
  ctx.drawImage(artImg, dx, dy, drawW, drawH);

  const isWide = format.id === 'x_16_9';
  const isStory = format.id === 'ig_story_9_16';

  // Subtle top-right radial vignette so the isotype sits cleanly
  const vigCenterY = isStory ? H * 0.12 : H * 0.08;
  const topVig = ctx.createRadialGradient(W * 0.88, vigCenterY, 10, W * 0.88, vigCenterY, W * 0.28);
  topVig.addColorStop(0, 'rgba(18, 15, 13, 0.55)');
  topVig.addColorStop(1, 'rgba(18, 15, 13, 0)');
  ctx.fillStyle = topVig;
  ctx.fillRect(0, 0, W, H * 0.35);

  // Smooth bottom gradient scrim for poster typography legibility
  const scrimStart = isWide ? H * 0.36 : isStory ? H * 0.52 : H * 0.46;
  const scrim = ctx.createLinearGradient(0, scrimStart, 0, H);
  scrim.addColorStop(0, 'rgba(18, 15, 13, 0)');
  scrim.addColorStop(0.42, 'rgba(18, 15, 13, 0.78)');
  scrim.addColorStop(1, 'rgba(18, 15, 13, 0.96)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, scrimStart, W, H - scrimStart);

  // Discreet hairline inner frame accent
  const inset = Math.round(W * 0.032);
  ctx.strokeStyle = 'rgba(243, 236, 226, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(inset, inset, W - inset * 2, H - inset * 2);

  const padSide = Math.round(W * 0.055);
  drawIsotypeTopRight(ctx, W, isoImg, isWide ? 82 : 88, padSide, isStory ? 165 : padSide);

  // Balanced centered poster block (leaves Story bottom safe zone open for IG Link sticker)
  const centerX = W * 0.5;
  const bottomY = isStory ? H - 250 : H - Math.round(H * 0.068);

  const ctaFontSize = isWide ? 22 : 24;
  const ctaHeight = isWide ? 48 : 52;
  const ctaPadX = 30;

  ctx.font = `700 ${ctaFontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  const ctaText = 'JUGÁ GRATIS';
  const ctaTextW = ctx.measureText(ctaText).width;
  const ctaBoxW = ctaTextW + ctaPadX * 2;
  const ctaX = centerX - ctaBoxW * 0.5;
  const ctaY = bottomY - ctaHeight;

  ctx.fillStyle = '#b52222';
  ctx.fillRect(ctaX, ctaY, ctaBoxW, ctaHeight);
  ctx.strokeStyle = 'rgba(224, 159, 62, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(ctaX, ctaY, ctaBoxW, ctaHeight);

  ctx.fillStyle = '#f3ece2';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText(ctaText, centerX, ctaY + ctaHeight / 2 + 1);

  const subtitleSize = isWide ? 34 : 40;
  const subtitleY = ctaY - (isWide ? 34 : 40);
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
  ctx.shadowBlur = 12;
  ctx.font = `600 ${subtitleSize}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = '#d7cbb9';
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'center';
  ctx.fillText('Justicia obrera y libertad', centerX, subtitleY);

  const titleSize = isWide ? 76 : 88;
  const titleY = subtitleY - (isWide ? 52 : 60);
  ctx.font = `700 ${titleSize}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = '#f3ece2';
  ctx.fillText('Simón Radowitzky', centerX, titleY);
  ctx.restore();

  const ruleY = titleY - (isWide ? 72 : 84);
  ctx.fillStyle = '#b52222';
  ctx.fillRect(centerX - 36, ruleY, 72, 3);
}

function drawGameplayFlyerToCanvas(
  canvas: HTMLCanvasElement,
  format: FormatSpec,
  shotSource: HTMLCanvasElement | HTMLImageElement,
  isoImg: HTMLImageElement | null,
  copy: { kicker: string; title: string; subtitle: string }
): void {
  const { width: W, height: H } = format;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isWide = format.id === 'x_16_9';
  const isSquare = format.id === 'square_1_1';
  const isStory = format.id === 'ig_story_9_16';

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#120f0d';
  ctx.fillRect(0, 0, W, H);

  if (isWide) {
    // Widescreen 16:9: full-bleed crisp gameplay with editorial scrim & centered caption
    const sw = shotSource instanceof HTMLImageElement ? shotSource.naturalWidth : shotSource.width;
    const sh = shotSource instanceof HTMLImageElement ? shotSource.naturalHeight : shotSource.height;
    const scale = Math.max(W / Math.max(1, sw), H / Math.max(1, sh));
    const dw = sw * scale;
    const dh = sh * scale;
    ctx.drawImage(shotSource, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);

    // Top scrim + bottom scrim for crisp typography without obscuring middle action
    const topScrim = ctx.createLinearGradient(0, 0, 0, H * 0.26);
    topScrim.addColorStop(0, 'rgba(18, 15, 13, 0.84)');
    topScrim.addColorStop(1, 'rgba(18, 15, 13, 0)');
    ctx.fillStyle = topScrim;
    ctx.fillRect(0, 0, W, H * 0.26);

    const botScrim = ctx.createLinearGradient(0, H * 0.54, 0, H);
    botScrim.addColorStop(0, 'rgba(18, 15, 13, 0)');
    botScrim.addColorStop(0.42, 'rgba(18, 15, 13, 0.78)');
    botScrim.addColorStop(1, 'rgba(18, 15, 13, 0.96)');
    ctx.fillStyle = botScrim;
    ctx.fillRect(0, H * 0.54, W, H * 0.46);

    const inset = Math.round(W * 0.025);
    ctx.strokeStyle = 'rgba(243, 236, 226, 0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(inset, inset, W - inset * 2, H - inset * 2);

    const pad = Math.round(W * 0.048);
    drawIsotypeTopRight(ctx, W, isoImg, 78, pad);

    ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillStyle = '#e09f3e';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(copy.kicker.toUpperCase(), pad, pad + 14);

    const centerX = W * 0.5;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 12;
    ctx.font = '700 58px "Fraunces", Georgia, serif';
    ctx.fillStyle = '#f3ece2';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(copy.title, centerX, H - 122);

    ctx.font = '500 25px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillStyle = '#d7cbb9';
    ctx.fillText(copy.subtitle, centerX, H - 78);
    ctx.restore();

    // Small centered CTA footer tag
    ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
    const ctaText = 'SIMÓN RADOWITZKY · JUGÁ GRATIS';
    const ctaW = ctx.measureText(ctaText).width + 38;
    ctx.fillStyle = '#b52222';
    ctx.fillRect(centerX - ctaW * 0.5, H - 56, ctaW, 34);
    ctx.fillStyle = '#f3ece2';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText(ctaText, centerX, H - 39);
    return;
  }

  // Portrait 4:5 (1080×1350) and Square 1:1 (1080×1080):
  // Clean dark-ink poster card with uncropped framed widescreen gameplay window in center
  const bgGlow = ctx.createRadialGradient(W * 0.5, H * 0.42, 40, W * 0.5, H * 0.42, W * 0.72);
  bgGlow.addColorStop(0, 'rgba(48, 35, 27, 0.42)');
  bgGlow.addColorStop(1, 'rgba(18, 15, 13, 0)');
  ctx.fillStyle = bgGlow;
  ctx.fillRect(0, 0, W, H);

  const inset = Math.round(W * 0.032);
  ctx.strokeStyle = 'rgba(243, 236, 226, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(inset, inset, W - inset * 2, H - inset * 2);

  const padX = Math.round(W * 0.068);
  const topPad = isSquare ? 52 : isStory ? 195 : 68;

  // Top-left kicker + Top-right Soberanía isotype
  ctx.font = `700 ${isSquare ? 19 : 21}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillStyle = '#e09f3e';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(copy.kicker.toUpperCase(), padX, topPad + 22);

  ctx.font = `600 ${isSquare ? 22 : 24}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = '#cbbda9';
  ctx.fillText('Simón Radowitzky · Justicia obrera y libertad', padX, topPad + 52);

  drawIsotypeTopRight(ctx, W, isoImg, isSquare ? 78 : 86, padX, topPad);

  // Framed 16:9 gameplay window
  const frameX = padX;
  const frameW = W - padX * 2;
  const frameH = Math.round((frameW * 9) / 16);
  const frameY = isSquare ? 178 : isStory ? 440 : 225;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 14;
  ctx.fillStyle = '#0d0b09';
  ctx.fillRect(frameX, frameY, frameW, frameH);
  ctx.restore();

  // Aspect-fill inside the 16:9 frame cleanly
  const sw = shotSource instanceof HTMLImageElement ? shotSource.naturalWidth : shotSource.width;
  const sh = shotSource instanceof HTMLImageElement ? shotSource.naturalHeight : shotSource.height;
  const imgScale = Math.max(frameW / Math.max(1, sw), frameH / Math.max(1, sh));
  const dw = sw * imgScale;
  const dh = sh * imgScale;
  ctx.save();
  ctx.beginPath();
  ctx.rect(frameX, frameY, frameW, frameH);
  ctx.clip();
  ctx.drawImage(shotSource, frameX + (frameW - dw) * 0.5, frameY + (frameH - dh) * 0.5, dw, dh);
  ctx.restore();

  // Crisp editorial border + crimson underline along screenshot frame
  ctx.strokeStyle = 'rgba(243, 236, 226, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(frameX, frameY, frameW, frameH);
  ctx.fillStyle = '#b52222';
  ctx.fillRect(frameX, frameY + frameH - 3, frameW, 4);

  // Centered editorial headline, subtitle & CTA below frame
  const centerX = W * 0.5;
  const belowFrameY = frameY + frameH;
  const bottomLimit = H - (isSquare ? 56 : isStory ? 250 : 78);

  // Centered crimson divider bar
  const ruleY = belowFrameY + (isSquare ? 42 : isStory ? 96 : 68);
  ctx.fillStyle = '#b52222';
  ctx.fillRect(centerX - 36, ruleY, 72, 3);

  const titleSize = isSquare ? 54 : 64;
  const titleY = ruleY + (isSquare ? 68 : 84);
  ctx.font = `700 ${titleSize}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = '#f3ece2';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(copy.title, centerX, titleY, frameW);

  const subSize = isSquare ? 24 : 28;
  ctx.font = `500 ${subSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillStyle = '#cbbda9';
  const subLines = wrapTextLines(ctx, copy.subtitle, frameW - 24);
  let subY = titleY + (isSquare ? 44 : 52);
  for (const line of subLines) {
    ctx.fillText(line, centerX, subY);
    subY += isSquare ? 34 : 40;
  }

  // Balanced CTA block anchored near bottom
  const ctaFontSize = isSquare ? 22 : 24;
  const ctaHeight = isSquare ? 48 : 52;
  const ctaPadX = 30;
  ctx.font = `700 ${ctaFontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  const ctaText = 'JUGÁ GRATIS';
  const ctaBoxW = ctx.measureText(ctaText).width + ctaPadX * 2;
  const ctaX = centerX - ctaBoxW * 0.5;
  const ctaY = bottomLimit - ctaHeight;

  ctx.fillStyle = '#b52222';
  ctx.fillRect(ctaX, ctaY, ctaBoxW, ctaHeight);
  ctx.strokeStyle = 'rgba(224, 159, 62, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(ctaX, ctaY, ctaBoxW, ctaHeight);

  ctx.fillStyle = '#f3ece2';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(ctaText, centerX, ctaY + ctaHeight / 2 + 1);
}

export function FlyerStudio({ onClose }: FlyerStudioProps) {
  const [mode, setMode] = useState<FlyerMode>('cover');
  const [selectedFormat, setSelectedFormat] = useState<FlyerFormatId>('ig_4_5');
  const [selectedSceneId, setSelectedSceneId] = useState<GameplaySceneId>('act1_lorea');
  const [kickerText, setKickerText] = useState(GAMEPLAY_PRESETS[0].kicker);
  const [titleText, setTitleText] = useState(GAMEPLAY_PRESETS[0].title);
  const [subtitleText, setSubtitleText] = useState(GAMEPLAY_PRESETS[0].subtitle);

  const [assetsReady, setAssetsReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [capturingShot, setCapturingShot] = useState(false);
  const [copiedKind, setCopiedKind] = useState<'ig' | 'x' | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const artRef = useRef<HTMLImageElement | null>(null);
  const isoRef = useRef<HTMLImageElement | null>(null);
  const shotCacheRef = useRef<Partial<Record<Exclude<GameplaySceneId, 'custom'>, HTMLCanvasElement>>>({});
  const customShotRef = useRef<HTMLImageElement | null>(null);
  const [activeShotVersion, setActiveShotVersion] = useState(0);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const activeSpec = FORMATS.find((f) => f.id === selectedFormat) || FORMATS[0];

  // Load static flyer assets (cover art + isotype + fonts)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await document.fonts.ready;
        const [art, iso] = await Promise.all([
          loadImg(ART_URL),
          loadImg(ISOTIPO_URL).catch(() => null),
        ]);
        if (cancelled) return;
        artRef.current = art;
        isoRef.current = iso;
        setAssetsReady(true);
      } catch {
        if (!cancelled) setLoadError(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Capture authentic real-game scene lazily when gameplay mode & preset are chosen
  useEffect(() => {
    if (mode !== 'gameplay' || selectedSceneId === 'custom') return;
    const preset = GAMEPLAY_PRESETS.find((p) => p.id === selectedSceneId);
    if (!preset) return;
    if (shotCacheRef.current[preset.id]) {
      setActiveShotVersion((v) => v + 1);
      return;
    }

    let cancelled = false;
    setCapturingShot(true);
    captureEngineShot(preset)
      .then((shotCanvas) => {
        if (cancelled) return;
        shotCacheRef.current[preset.id] = shotCanvas;
        setCapturingShot(false);
        setActiveShotVersion((v) => v + 1);
      })
      .catch(() => {
        if (!cancelled) setCapturingShot(false);
      });

    return () => {
      cancelled = true;
    };
  }, [mode, selectedSceneId]);

  // Draw active flyer canvas
  useEffect(() => {
    if (!assetsReady || !canvasRef.current) return;
    if (mode === 'cover') {
      if (!artRef.current) return;
      drawCoverFlyerToCanvas(canvasRef.current, activeSpec, artRef.current, isoRef.current);
      return;
    }

    const shotSource =
      selectedSceneId === 'custom'
        ? customShotRef.current
        : shotCacheRef.current[selectedSceneId];
    if (!shotSource) return;

    drawGameplayFlyerToCanvas(canvasRef.current, activeSpec, shotSource, isoRef.current, {
      kicker: kickerText,
      title: titleText,
      subtitle: subtitleText,
    });
  }, [
    assetsReady,
    mode,
    activeSpec,
    selectedSceneId,
    activeShotVersion,
    kickerText,
    titleText,
    subtitleText,
  ]);

  const handleSelectPreset = useCallback((preset: GameplayPreset) => {
    setSelectedSceneId(preset.id);
    setKickerText(preset.kicker);
    setTitleText(preset.title);
    setSubtitleText(preset.subtitle);
  }, []);

  const handleUploadCustomShot = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== 'string') return;
      try {
        const img = await loadImg(reader.result);
        customShotRef.current = img;
        setSelectedSceneId('custom');
        setKickerText('MEMORIA HISTÓRICA · 2D');
        setTitleText('Memoria y lucha en 2D');
        setSubtitleText('Tres actos históricos con sigilo, acción y archivos reales.');
        setActiveShotVersion((v) => v + 1);
      } catch {
        // Ignore broken upload
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }, []);

  const handleDownloadFlyer = useCallback(() => {
    if (!canvasRef.current) return;
    const filename =
      mode === 'cover'
        ? activeSpec.coverFilename
        : `${activeSpec.gameplayFilenamePrefix}_${selectedSceneId}.png`;

    canvasRef.current.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    }, 'image/png');
  }, [activeSpec, mode, selectedSceneId]);

  const handleDownloadRawSource = useCallback(() => {
    if (mode === 'cover') {
      const a = document.createElement('a');
      a.href = ART_URL;
      a.download = 'ilustracion_simon_radowitzky_escena1.jpg';
      a.click();
      return;
    }

    const shot =
      selectedSceneId === 'custom'
        ? customShotRef.current
        : shotCacheRef.current[selectedSceneId];
    if (!shot) return;

    if (shot instanceof HTMLCanvasElement) {
      shot.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `captura_juego_${selectedSceneId}.png`;
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      }, 'image/png');
    } else {
      const a = document.createElement('a');
      a.href = shot.src;
      a.download = 'captura_juego_propia.png';
      a.click();
    }
  }, [mode, selectedSceneId]);

  const handleCopy = useCallback(async (kind: 'ig' | 'x') => {
    try {
      await navigator.clipboard.writeText(kind === 'ig' ? IG_COPY : X_COPY);
      setCopiedKind(kind);
      window.setTimeout(() => setCopiedKind(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-[#120f0d] text-[#f3ece2] overflow-y-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-5 sm:py-7">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f3ece2]/15 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[42px] text-xs font-medium text-[#f3ece2] bg-[#1e1814] hover:bg-[#2a211c] border border-[#f3ece2]/20 rounded-md cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver al juego</span>
            </button>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#f3ece2]">
                Estudio de Flyers · Soberanía
              </h1>
              <p className="text-xs text-[#cbbda9]">
                Portada ilustrada y placas con capturas reales del motor del juego listas en PNG para IG y X
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadRawSource}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[42px] text-xs font-medium text-[#f3ece2] bg-[#1e1814] hover:bg-[#2a211c] border border-[#f3ece2]/20 rounded-md cursor-pointer whitespace-nowrap shrink-0"
            >
              <ImageIcon className="w-4 h-4 text-[#e09f3e]" />
              <span>{mode === 'cover' ? 'Descargar solo ilustración' : 'Descargar captura sola'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadFlyer}
              disabled={!assetsReady || (mode === 'gameplay' && capturingShot)}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold text-[#f3ece2] bg-[#b52222] hover:bg-[#c82828] disabled:opacity-50 rounded-md cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Descargar Flyer PNG</span>
            </button>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <button
            type="button"
            onClick={() => setMode('cover')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'cover'
                ? 'bg-[#b52222] border-[#e09f3e]/60 text-[#f3ece2]'
                : 'bg-[#181310] border-[#f3ece2]/15 text-[#cbbda9] hover:border-[#f3ece2]/35 hover:text-[#f3ece2]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Slide 1 · Portada ilustrada</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('gameplay')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'gameplay'
                ? 'bg-[#b52222] border-[#e09f3e]/60 text-[#f3ece2]'
                : 'bg-[#181310] border-[#f3ece2]/15 text-[#cbbda9] hover:border-[#f3ece2]/35 hover:text-[#f3ece2]'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Slides 2 y 3 · Capturas reales del juego</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start">
          {/* Left: Live Rendered Flyer Canvas */}
          <div className="bg-[#181310] border border-[#f3ece2]/15 rounded-md p-4 flex flex-col items-center">
            {loadError ? (
              <div className="py-16 text-center text-sm text-[#e09f3e]">
                No se pudo cargar la ilustración del flyer.
              </div>
            ) : !assetsReady || (mode === 'gameplay' && capturingShot) ? (
              <div className="py-20 text-center text-sm text-[#cbbda9]">
                {mode === 'gameplay'
                  ? 'Capturando escena real del juego…'
                  : 'Renderizando flyer en alta resolución…'}
              </div>
            ) : (
              <canvas
                ref={canvasRef}
                className="max-w-full max-h-[70vh] w-auto h-auto rounded-sm shadow-2xl border border-[#f3ece2]/12"
              />
            )}
            <div className="mt-3 text-xs text-[#cbbda9] font-mono tabular-nums">
              {activeSpec.platformHint}
            </div>
          </div>

          {/* Right: Controls & Copies */}
          <div className="space-y-5">
            {/* Format selector */}
            <div className="bg-[#181310] border border-[#f3ece2]/15 rounded-md p-4 space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#e09f3e] mb-2">Formato adaptable</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                  {FORMATS.map((fmt) => {
                    const active = fmt.id === selectedFormat;
                    return (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => setSelectedFormat(fmt.id)}
                        className={`text-left px-3.5 py-2.5 min-h-[44px] rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#2a1d17] border-[#e09f3e] text-[#f3ece2]'
                            : 'bg-[#120f0d] border-[#f3ece2]/15 text-[#cbbda9] hover:border-[#f3ece2]/35 hover:text-[#f3ece2]'
                        }`}
                      >
                        <div className="text-xs font-semibold">{fmt.label}</div>
                        <div className="text-[11px] text-[#9e9081] mt-0.5">{fmt.platformHint}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Gameplay preset selector & text tuning */}
              {mode === 'gameplay' && (
                <div className="border-t border-[#f3ece2]/10 pt-4 space-y-3.5">
                  <div>
                    <div className="text-xs font-semibold text-[#e09f3e] mb-2">
                      Escena capturada automáticamente del juego
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                      {GAMEPLAY_PRESETS.map((preset) => {
                        const active = selectedSceneId === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => handleSelectPreset(preset)}
                            className={`text-left px-3 py-2 min-h-[42px] rounded-md border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#2a1d17] border-[#e09f3e] text-[#f3ece2]'
                                : 'bg-[#120f0d] border-[#f3ece2]/15 text-[#cbbda9] hover:border-[#f3ece2]/35 hover:text-[#f3ece2]'
                            }`}
                          >
                            <div className="text-xs font-semibold">{preset.tabLabel}</div>
                            <div className="text-[11px] text-[#9e9081]">{preset.title}</div>
                          </button>
                        );
                      })}
                    </div>

                    <input
                      ref={uploadInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleUploadCustomShot}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => uploadInputRef.current?.click()}
                      className="mt-2.5 w-full inline-flex items-center justify-center gap-2 px-3 py-2 min-h-[40px] text-xs font-medium text-[#cbbda9] hover:text-[#f3ece2] bg-[#120f0d] hover:bg-[#1e1814] border border-dashed border-[#f3ece2]/25 rounded-md cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#e09f3e]" />
                      <span>Opcional: subir otra captura propia</span>
                    </button>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <div>
                      <label htmlFor="gp-kicker" className="block text-[11px] text-[#cbbda9] mb-1">
                        Epígrafe superior
                      </label>
                      <input
                        id="gp-kicker"
                        type="text"
                        value={kickerText}
                        onChange={(e) => setKickerText(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-[#120f0d] text-[#f3ece2] border border-[#f3ece2]/20 rounded focus:outline-none focus:border-[#e09f3e]"
                      />
                    </div>
                    <div>
                      <label htmlFor="gp-title" className="block text-[11px] text-[#cbbda9] mb-1">
                        Título de la placa
                      </label>
                      <input
                        id="gp-title"
                        type="text"
                        value={titleText}
                        onChange={(e) => setTitleText(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-[#120f0d] text-[#f3ece2] border border-[#f3ece2]/20 rounded focus:outline-none focus:border-[#e09f3e]"
                      />
                    </div>
                    <div>
                      <label htmlFor="gp-subtitle" className="block text-[11px] text-[#cbbda9] mb-1">
                        Bajada corta
                      </label>
                      <input
                        id="gp-subtitle"
                        type="text"
                        value={subtitleText}
                        onChange={(e) => setSubtitleText(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-[#120f0d] text-[#f3ece2] border border-[#f3ece2]/20 rounded focus:outline-none focus:border-[#e09f3e]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Copy blocks for IG & X */}
            <div className="bg-[#181310] border border-[#f3ece2]/15 rounded-md p-4 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#e09f3e]">Copy sugerido · Instagram</span>
                <button
                  type="button"
                  onClick={() => handleCopy('ig')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#f3ece2] bg-[#241c17] border border-[#f3ece2]/15 rounded cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedKind === 'ig' ? <Check className="w-3.5 h-3.5 text-[#78b889]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKind === 'ig' ? 'Copiado' : 'Copiar IG'}</span>
                </button>
              </div>
              <p className="text-xs text-[#d5c8b6] whitespace-pre-line leading-relaxed bg-[#120f0d] p-3 rounded border border-[#f3ece2]/10">
                {IG_COPY}
              </p>

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-xs font-semibold text-[#e09f3e]">Copy sugerido · X</span>
                <button
                  type="button"
                  onClick={() => handleCopy('x')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#f3ece2] bg-[#241c17] border border-[#f3ece2]/15 rounded cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedKind === 'x' ? <Check className="w-3.5 h-3.5 text-[#78b889]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKind === 'x' ? 'Copiado' : 'Copiar X'}</span>
                </button>
              </div>
              <p className="text-xs text-[#d5c8b6] whitespace-pre-line leading-relaxed bg-[#120f0d] p-3 rounded border border-[#f3ece2]/10">
                {X_COPY}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
