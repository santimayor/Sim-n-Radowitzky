export type ActId = 1 | 2 | 3 | 4;

export type GameScreen =
  | 'TITLE'
  | 'INTRO_ACT'
  | 'PLAYING'
  | 'DIALOGUE'
  | 'DILEMMA'
  | 'PAUSED'
  | 'GAME_OVER'
  | 'ACT_COMPLETE'
  | 'VICTORY';

export type SpeakerId =
  | 'simon'
  | 'compa'
  | 'apolinario'
  | 'narrator'
  | 'guard'
  | 'militante'
  | 'salvadora'
  | 'socialista'
  | 'comunista';

export interface DialogueLine {
  speaker: SpeakerId;
  name: string;
  role: string;
  text: string;
}

export interface Platform {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'ground' | 'barricade' | 'balcony' | 'roof' | 'ledge' | 'stone' | 'ice' | 'dock';
  propStyle?: 'cart' | 'kiosk' | 'cobble_barricade' | 'wagon' | 'scaffold';
  grabbable?: boolean;
  oneWay?: boolean;
}

export interface ShadowZone {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  coverKind?: 'shadow' | 'column' | 'carriage' | 'kiosk';
}

export interface PatrolGuard {
  id: string;
  x: number;
  y: number;
  minX: number;
  maxX: number;
  speed: number;
  visionRange: number;
  dir: 1 | -1;
  kind: 'police' | 'warden' | 'liga';
  hp?: number;
  hasShield?: boolean;
  isShooter?: boolean;
  isEscort?: boolean;
  keyGateId?: string;
}

export interface HazardZone {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'barbed_wire' | 'cliff_gap';
  label?: string;
}

export interface WorkerAllyDef {
  id: string;
  x: number;
  y: number;
  minX: number;
  maxX: number;
  kind: 'fighter' | 'banner' | 'lookout' | 'prisoner';
  rallied?: boolean;
  hasFlag?: boolean;
}

export interface CavalryUnit {
  id: string;
  laneY: number;
  triggerX: number;
  startX: number;
  endX: number;
  dir: 1 | -1;
  speed: number;
  cooldown: number;
}

export interface WatchtowerLight {
  id: string;
  originX: number;
  originY: number;
  groundY: number;
  minAngle: number;
  maxAngle: number;
  sweepSpeed: number;
  beamWidth: number;
  phase?: number;
}

export interface Interactable {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind:
    | 'comrade'
    | 'bomb_stash'
    | 'lever'
    | 'brazier'
    | 'stone_pile'
    | 'medkit'
    | 'barricade_build'
    | 'historic_object'
    | 'coalition_stop'
    | 'printing_press'
    | 'fusebox'
    | 'exit_door'
    | 'escape_boat';
  label: string;
  targetGateId?: string;
  targetSearchlightId?: string;
  requiredForExit?: boolean;
}

export interface GateObstacle {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  open: boolean;
}

export interface CheckpointDef {
  id: string;
  x: number;
  y: number;
  sceneName: string;
}

export interface DialogueTrigger {
  id: string;
  x: number;
  lines: DialogueLine[];
  alliesAlreadyRalliedLines?: DialogueLine[];
}

export interface DilemmaChoice {
  id: string;
  label: string;
  summary: string;
  consequenceHint: string;
}

export interface DilemmaDef {
  id: string;
  triggerX: number;
  actLabel: string;
  title: string;
  context: string;
  choices: [DilemmaChoice, DilemmaChoice];
}

export interface CarriageDef {
  startX: number;
  endX: number;
  y: number;
  speed: number;
}

export interface PamphletDef {
  id: string;
  actId: ActId;
  x: number;
  y: number;
  isInteractiveClipping?: boolean;
  publication: string;
  quoteSource?: string;
  dateLabel: string;
  title: string;
  excerpt?: string;
  historicalNote: string;
  locationHint: string;
}

export interface ActDefinition {
  id: ActId;
  roman: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  locationLabel: string;
  backdropUrl: string;
  historicalBrief: string;
  objectiveSummary: string;
  palette: {
    skyTop: string;
    skyBottom: string;
    ground: string;
    platform: string;
    platformTrim: string;
    accent: string;
    lampGlow: string;
  };
  worldWidth: number;
  spawn: { x: number; y: number };
  hasWarmthMechanic?: boolean;
  playerVariant?: 'simon' | 'militante';
  ammoVariant?: 'stone' | 'flyer';
  isExtraAct?: boolean;
  carriage?: CarriageDef;
  openingDialogue: DialogueLine[];
  closingDialogue: DialogueLine[];
  platforms: Platform[];
  shadows: ShadowZone[];
  guards: PatrolGuard[];
  hazards?: HazardZone[];
  allies: WorkerAllyDef[];
  cavalry: CavalryUnit[];
  searchlights: WatchtowerLight[];
  interactables: Interactable[];
  gates: GateObstacle[];
  checkpoints: CheckpointDef[];
  dialogueTriggers: DialogueTrigger[];
  dilemmas?: DilemmaDef[];
  pamphlets: PamphletDef[];
}

export type DifficultyId = 'easy' | 'moderate' | 'hard';
export type TouchControlMode = 'gestures' | 'buttons';

export interface DifficultyConfig {
  id: DifficultyId;
  label: string;
  shortLabel: string;
  description: string;
  maxHealth: number;
  medkitsPerAct: number;
  startStones: number;
  maxStones: number;
  invulnDuration: number;
  guardSpeedScale: number;
  guardVisionScale: number;
  guardExtraHp: number;
  cavalrySpeedScale: number;
  alertGainScale: number;
  warmthDrainScale: number;
  staminaDrainScale: number;
  staminaRegenScale: number;
}

export const DIFFICULTY_CONFIGS: Record<DifficultyId, DifficultyConfig> = {
  easy: {
    id: 'easy',
    label: 'Fácil (como nacer burgués)',
    shortLabel: 'Fácil',
    description: '5 de vitalidad, 8 adoquines iniciales, 1 botiquín por acto y patrullas lentas.',
    maxHealth: 5,
    medkitsPerAct: 1,
    startStones: 8,
    maxStones: 14,
    invulnDuration: 1.6,
    guardSpeedScale: 0.78,
    guardVisionScale: 0.8,
    guardExtraHp: 0,
    cavalrySpeedScale: 0.84,
    alertGainScale: 0.68,
    warmthDrainScale: 0.55,
    staminaDrainScale: 0.78,
    staminaRegenScale: 1.25,
  },
  moderate: {
    id: 'moderate',
    label: 'Moderado (como los socialdemócratas)',
    shortLabel: 'Moderado',
    description: '4 de vitalidad, 4 adoquines, 1 botiquín por acto, vigilancia exigente y tiro corto al fatigarse.',
    maxHealth: 4,
    medkitsPerAct: 1,
    startStones: 4,
    maxStones: 10,
    invulnDuration: 1.25,
    guardSpeedScale: 1,
    guardVisionScale: 1,
    guardExtraHp: 0,
    cavalrySpeedScale: 1,
    alertGainScale: 1,
    warmthDrainScale: 1,
    staminaDrainScale: 1,
    staminaRegenScale: 1,
  },
  hard: {
    id: 'hard',
    label: 'Difícil (pero gratificante, como la revolución)',
    shortLabel: 'Difícil',
    description: '3 de vitalidad, sin botiquines, guardias armados, mayor alerta, frío austral y tiro corto al fatigarse.',
    maxHealth: 3,
    medkitsPerAct: 0,
    startStones: 3,
    maxStones: 8,
    invulnDuration: 0.95,
    guardSpeedScale: 1.22,
    guardVisionScale: 1.18,
    guardExtraHp: 1,
    cavalrySpeedScale: 1.16,
    alertGainScale: 1.38,
    warmthDrainScale: 1.35,
    staminaDrainScale: 1.18,
    staminaRegenScale: 0.85,
  },
};

export type BadgeId =
  | 'sin_deteccion'
  | 'sin_checkpoints'
  | 'intocable'
  | 'solidaridad_fora'
  | 'justicia_recoleta'
  | 'evasion_austral'
  | 'revolucionario'
  | 'tres_actos'
  | 'indulto_1930';

export interface BadgeDef {
  id: BadgeId;
  title: string;
  condition: string;
  icon: 'shadow' | 'flag' | 'shield' | 'users' | 'target' | 'anchor' | 'flame' | 'star';
}

export const CAMPAIGN_BADGES: BadgeDef[] = [
  {
    id: 'sin_deteccion',
    title: 'Sombra en el Zaguán',
    condition: 'Completa cualquier acto sin ser detectado.',
    icon: 'shadow',
  },
  {
    id: 'sin_checkpoints',
    title: 'De un Solo Aliento',
    condition: 'Completa cualquier acto sin usar checkpoints.',
    icon: 'flag',
  },
  {
    id: 'intocable',
    title: 'Piel de Acero',
    condition: 'Supera cualquier acto sin recibir daño.',
    icon: 'shield',
  },
  {
    id: 'solidaridad_fora',
    title: 'Solidaridad Obrera',
    condition: 'Auxilia a los 3 heridos y reagrupa obreros en el Acto I.',
    icon: 'users',
  },
  {
    id: 'justicia_recoleta',
    title: 'Justicia de Noviembre',
    condition: 'Completa el Acto II sin ser detectado en Recoleta.',
    icon: 'target',
  },
  {
    id: 'evasion_austral',
    title: 'Rumbo al Canal Beagle',
    condition: 'Completa la fuga del Penal de Ushuaia (Acto III).',
    icon: 'anchor',
  },
  {
    id: 'revolucionario',
    title: 'Pulso Revolucionario',
    condition: 'Completa cualquier acto en dificultad Difícil.',
    icon: 'flame',
  },
  {
    id: 'tres_actos',
    title: 'Crónica Completa',
    condition: 'Completa los tres actos de la campaña.',
    icon: 'star',
  },
  {
    id: 'indulto_1930',
    title: 'Libertad al Preso 155',
    condition: 'Completa el Acto Extra: Campaña por la liberación (1920–1930).',
    icon: 'flag',
  },
];

export interface ActCompletionStats {
  actId: ActId;
  elapsedSeconds: number;
  rescuedCount: number;
  ralliedCount: number;
  checkpointsUsed: number;
  wasDetected: boolean;
  damageTaken: number;
  difficulty: DifficultyId;
  dilemmaOutcome?: string;
}

export interface HudSnapshot {
  actId: ActId;
  actTitle: string;
  sceneName: string;
  health: number;
  maxHealth: number;
  stones: number;
  maxStones: number;
  alliesActive: number;
  defeatedGuards: number;
  warmth: number;
  hasWarmth: boolean;
  stamina: number;
  maxStamina: number;
  staminaExhausted: boolean;
  paceMode: 'walk' | 'run';
  stealthState: 'visible' | 'hidden' | 'alert' | 'detected';
  alertLevel: number;
  objectiveText: string;
  promptLabel: string | null;
  checkpointIndex: number;
  totalCheckpoints: number;
  hasBomb: boolean;
  carriageHit: boolean;
  rescuedCount: number;
  totalRescues: number;
  elapsedSeconds: number;
  checkpointsUsed: number;
  difficultyLabel: string;
  pamphletsCollectedInAct: number;
  pamphletsTotalInAct: number;
  keysHeld?: number;
  keysTotal?: number;
  ammoKind?: 'stone' | 'flyer';
  coalitionCount?: number;
  coalitionTotal?: number;
  nearbyGuardInMelee?: boolean;
}

export interface CampaignStats {
  completedActs: ActId[];
  totalSeconds: number;
  totalRetries: number;
  rescuedComrades: number;
}
