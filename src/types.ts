/**
 * Represents a single ability (passive, action, or phase ability)
 */
export interface NimbleAbility {
  /** Name of the ability */
  name: string;
  /** Description text */
  description: string;
  /** Usage count/frequency (e.g., "2x", "3/day", "Recharge 5-6") */
  uses?: string;
  /** Damage dice (e.g., "1d8+4") */
  damage?: string;
  /** Additional effect (e.g., "on damage: Dazed") */
  effect?: string;
}

/**
 * Represents the actions section which can be single or multi-mode
 */
export interface NimbleActions {
  /** Action mode: 'single' for one action per turn, 'multi' for choice between actions */
  mode: 'single' | 'multi';
  /** Intro text for multi-mode actions (e.g., "After each hero's turn, choose one:") */
  intro?: string;
  /** List of available actions */
  list: NimbleAbility[];
}

/**
 * Structured phase data for bloodied/last_stand with HP threshold
 */
export interface NimblePhase {
  /** HP threshold for this phase */
  hp?: number;
  /** Description text for this phase */
  description?: string;
  /** List of abilities in this phase */
  abilities?: NimbleAbility[];
}

/**
 * Main statblock data structure
 */
export interface NimbleStatblock {
  // Required fields
  /** Monster name */
  name: string;
  
  // Optional basic stats
  /** Monster type (e.g., "Solo Dumb Ogre") - shown above name for legendary */
  type?: string;
  /** Flavor text (shown below name) */
  flavor?: string;
  /** Level (can be number or string like "1/2") */
  level?: string | number;
  /** Hit points */
  hp?: number;
  /** Armor type: none/-/L/M/H */
  armor?: 'none' | '-' | 'L' | 'M' | 'H';
  /** Movement speed in squares */
  speed?: number;
  /** Saving throw bonuses/penalties (e.g., "STR+, INT-") */
  saves?: string;
  
  // Abilities
  /** Passive abilities */
  passives?: NimbleAbility[];
  /** Actions (can be simple array or structured with mode) */
  actions?: NimbleActions;
  
  // Legendary monster fields
  /** Whether this is a legendary monster */
  legendary?: boolean;
  /** Number of legendary resistances */
  legendary_resistances?: number;
  /** Bloodied phase (structured with HP threshold and description) */
  bloodied?: NimblePhase;
  /** Last stand phase (structured with HP threshold and description) */
  last_stand?: NimblePhase;
}

/**
 * Result of parsing a statblock
 */
export interface ParseResult {
  /** Whether parsing succeeded */
  success: boolean;
  /** Parsed statblock data (if successful) */
  data?: NimbleStatblock;
  /** Error message (if failed) */
  error?: string;
}

/**
 * Raw phase input (can be string, object with hp/description, or array of abilities)
 */
export interface RawPhaseInput {
  hp?: number;
  description?: string;
  abilities?: (string | RawAbilityInput)[];
}

/**
 * Raw YAML input structure (before normalization)
 */
export interface RawStatblockInput {
  name?: string;
  type?: string;
  flavor?: string;
  level?: string | number;
  hp?: number;
  armor?: string;
  speed?: number;
  saves?: string;
  passives?: (string | RawAbilityInput)[];
  actions?: RawActionsInput | (string | RawAbilityInput)[];
  legendary?: boolean;
  legendary_resistances?: number;
  bloodied?: RawPhaseInput | (string | RawAbilityInput)[];
  last_stand?: RawPhaseInput | (string | RawAbilityInput)[];
}

/**
 * Raw ability input (can be string or object)
 */
export interface RawAbilityInput {
  name?: string;
  description?: string;
  uses?: string;
  damage?: string;
  effect?: string;
}

/**
 * Raw actions input structure
 */
export interface RawActionsInput {
  mode?: 'single' | 'multi';
  intro?: string;
  list?: (string | RawAbilityInput)[];
}
