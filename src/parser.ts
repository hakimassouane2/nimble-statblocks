import { parseYaml } from 'obsidian';
import { 
  NimbleStatblock, 
  NimbleAbility, 
  NimbleActions,
  NimblePhase,
  ParseResult, 
  RawStatblockInput,
  RawAbilityInput,
  RawActionsInput,
  RawPhaseInput
} from './types';

/**
 * Parse a YAML string into a NimbleStatblock
 */
export function parseStatblock(source: string): ParseResult {
  try {
    const rawData = parseYaml(source) as RawStatblockInput;
    
    // Validate required fields
    if (!rawData || !rawData.name) {
      return {
        success: false,
        error: 'Missing required field: name'
      };
    }
    
    // Build the normalized statblock
    const data: NimbleStatblock = {
      name: rawData.name
    };
    
    // Optional basic stats
    if (rawData.level !== undefined) {
      data.level = rawData.level;
    }
    
    if (rawData.hp !== undefined) {
      data.hp = rawData.hp;
    }
    
    if (rawData.armor !== undefined) {
      data.armor = normalizeArmor(rawData.armor);
    }
    
    if (rawData.speed !== undefined) {
      data.speed = rawData.speed;
    }
    
    if (rawData.saves !== undefined) {
      data.saves = rawData.saves;
    }
    
    // Parse passives
    if (rawData.passives && Array.isArray(rawData.passives)) {
      data.passives = rawData.passives.map(parseAbilityInput);
    }
    
    // Parse actions
    if (rawData.actions) {
      data.actions = parseActions(rawData.actions);
    }
    
    // Type field (for legendary monsters)
    if (rawData.type) {
      data.type = rawData.type;
    }
    
    // Flavor text
    if (rawData.flavor) {
      data.flavor = rawData.flavor;
    }
    
    // Legendary flag
    if (rawData.legendary) {
      data.legendary = true;
      
      if (rawData.legendary_resistances !== undefined) {
        data.legendary_resistances = rawData.legendary_resistances;
      }
    }
    
    // Bloodied and Last Stand (can exist without legendary flag)
    if (rawData.bloodied) {
      data.bloodied = parsePhase(rawData.bloodied);
    }
    
    if (rawData.last_stand) {
      data.last_stand = parsePhase(rawData.last_stand);
    }
    
    return { success: true, data };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'Unknown error';
    return {
      success: false,
      error: `YAML parse error: ${errorMessage}`
    };
  }
}

/**
 * Normalize armor value to standard format
 */
function normalizeArmor(armor: string | undefined): NimbleStatblock['armor'] {
  if (!armor) return '-';
  
  const value = String(armor).toUpperCase().trim();
  switch (value) {
    case 'NONE':
    case '-':
    case '':
      return '-';
    case 'L':
    case 'LIGHT':
      return 'L';
    case 'M':
    case 'MEDIUM':
      return 'M';
    case 'H':
    case 'HEAVY':
      return 'H';
    default:
      return '-';
  }
}

/**
 * Parse a phase (bloodied/last_stand) from raw input
 * Can be:
 * - An array of abilities: [{name, description}, ...]
 * - An object with hp, description, and optional abilities
 */
function parsePhase(rawPhase: RawPhaseInput | (string | RawAbilityInput)[]): NimblePhase {
  // If it's an array, treat as list of abilities (legacy format)
  if (Array.isArray(rawPhase)) {
    return {
      abilities: rawPhase.map(parseAbilityInput)
    };
  }
  
  // It's an object with hp/description/abilities
  const phase: NimblePhase = {};
  
  if (rawPhase.hp !== undefined) {
    phase.hp = rawPhase.hp;
  }
  
  if (rawPhase.description) {
    phase.description = rawPhase.description;
  }
  
  if (rawPhase.abilities && Array.isArray(rawPhase.abilities)) {
    phase.abilities = rawPhase.abilities.map(parseAbilityInput);
  }
  
  return phase;
}

/**
 * Parse actions from raw input (can be array or object with mode)
 */
function parseActions(rawActions: RawActionsInput | (string | RawAbilityInput)[]): NimbleActions {
  // If it's a simple array, treat as single-mode actions
  if (Array.isArray(rawActions)) {
    return {
      mode: 'single',
      list: rawActions.map(parseAbilityInput)
    };
  }
  
  // It's an object with mode/intro/list
  const actionsObj = rawActions as RawActionsInput;
  return {
    mode: actionsObj.mode || 'single',
    intro: actionsObj.intro,
    list: actionsObj.list ? actionsObj.list.map(parseAbilityInput) : []
  };
}

/**
 * Parse a single ability from string or object format
 */
function parseAbilityInput(ability: string | RawAbilityInput): NimbleAbility {
  // If it's already an object, normalize it
  if (typeof ability !== 'string') {
    return {
      name: ability.name || '',
      description: ability.description || '',
      uses: ability.uses,
      damage: ability.damage,
      effect: ability.effect
    };
  }
  
  // Parse string format
  return parseAbilityString(ability);
}

/**
 * Parse ability from string format
 * Supports formats:
 * - "Name (uses). damage, effect"
 * - "Name (uses). description"
 * - "Name. Description"
 * - "Just a description"
 */
function parseAbilityString(ability: string): NimbleAbility {
  // Try to match: "Name (uses). rest"
  // Example: "Poison Blade (2x). 1d8+4, on damage: Dazed"
  const usesMatch = ability.match(/^([^.(]+)\s*\(([^)]+)\)\.\s*(.*)$/);
  
  if (usesMatch) {
    const [, name, uses, rest] = usesMatch;
    return {
      name: name.trim(),
      uses: uses.trim(),
      description: rest.trim()
    };
  }
  
  // Try to match: "Name. Description"
  // Example: "Parry. Treat attacks against you that roll 2 as a miss."
  const simpleMatch = ability.match(/^([^.]+)\.\s*(.*)$/);
  
  if (simpleMatch) {
    const [, name, description] = simpleMatch;
    return {
      name: name.trim(),
      description: description.trim()
    };
  }
  
  // Fallback: entire string is description
  return {
    name: '',
    description: ability.trim()
  };
}
