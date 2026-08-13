# Document de Travail : Plugin Obsidian "Nimble Statblock"

## 📋 Aperçu du Projet

### Objectif
Créer un plugin Obsidian qui permet de rendre des statblocks de monstres pour le système **Nimble TTRPG** directement dans les notes, en utilisant un code block personnalisé avec le tag `nimble-statblock`.

### Style de Référence
Le style visuel est basé sur le générateur de [nimbrew.net/statblock-generic](https://nimbrew.net/statblock-generic) :
- Carte avec fond crème/beige
- Bordures stylisées avec coins arrondis
- Header avec nom, niveau, HP et armure
- Section passive avec fond coloré (bannière)
- Section actions avec formatage distinctif
- Police serif pour les titres, sans-serif pour le contenu

---

## 🎮 Système Nimble TTRPG - Concepts Clés

### Structure d'un Statblock Monstre

| Champ | Description | Exemple |
|-------|-------------|---------|
| **Name** | Nom du monstre | "Bandit Assassin" |
| **Level** | Niveau (Lvl 1, 1/2, etc.) | "Lvl 2" |
| **HP** | Points de vie | 24 |
| **Armor** | Type d'armure (-, L, M, H) | "M" (Medium) |
| **Speed** | Vitesse de déplacement | 6 |
| **Saves** | Jets de sauvegarde avec bonus/malus | "STR+, INT-" |
| **Passives** | Capacités passives | "Parry. Treat attacks..." |
| **Actions** | Actions disponibles | "Poison Blade (2x). 1d8+4..." |

### Types d'Armure Nimble
- `-` ou `None` : Pas d'armure (dégâts normaux)
- `L` : Armure légère (AC 0-13)
- `M` : Armure moyenne (AC 14-17) - ignore les modificateurs de dégâts
- `H` : Armure lourde (AC 18+) - demi-dégâts

### Saves (Jets de Sauvegarde)
- `STR` : Force (remplace CON et STR de D&D 5e)
- `DEX` : Dextérité
- `INT` : Intelligence
- `WIS` : Sagesse  
- `CHA` : Charisme
- `WILL` : Volonté (remplace INT, CHA, WIS combinés)
- Suffixe `+` : Avantage sur ce save
- Suffixe `-` : Désavantage sur ce save

### Types de Monstres
1. **Regular** : Monstres standards
2. **Legendary** : Agissent après CHAQUE tour de héros, ont des résistances légendaires et des phases (Bloodied, Last Stand)

---

## 📝 Syntaxe du Code Block

### Format YAML Proposé

```nimble-statblock
name: Bandit Assassin
level: 2
hp: 24
armor: M
speed: 6
saves: STR+, INT-

passives:
  - name: Parry
    description: Treat attacks against you that roll 2 as a miss.
  - name: Sneak
    description: You are invisible until you attack.

actions:
  - name: Poison Blade
    uses: 2x
    damage: 1d8+4
    effect: "on damage: Dazed"
```

### Format Alternatif (Simplifié)

```nimble-statblock
name: Bandit Assassin
level: 2
hp: 24
armor: M
speed: 6
saves: STR+, INT-

passives:
  - "Parry. Treat attacks against you that roll 2 as a miss."
  - "Sneak. You are invisible until you attack."

actions:
  - "Poison Blade (2x). 1d8+4, on damage: Dazed"
```

### Format pour Monstres Légendaires

```nimble-statblock
name: Grimbeak the Unyielding
level: 8
hp: 120
armor: H
speed: 8
saves: STR+, WILL+
legendary: true
legendary_resistances: 3

passives:
  - "Fearsome Presence. Enemies within 6 squares have disadvantage on attacks."

actions:
  mode: multi  # "single" ou "multi" (choix entre actions)
  intro: "After each hero's turn, choose one:"
  list:
    - "Savage Screech. All enemies within 4 squares take 2d6 thunder damage."
    - "Rending Claws (2x). 2d8+6 slashing damage."

bloodied:  # Activé à 50% HP
  - "Enraged. Gains +2 to all damage rolls."

last_stand:  # Activé à 0 HP
  - "Desperate Fury. Can move and attack on each turn."
```

---

## 🎨 Spécifications CSS/Design

### Palette de Couleurs (basée sur nimbrew.net)

```css
:root {
  /* Couleurs principales */
  --nimble-bg-primary: #f5f0e1;      /* Fond crème/parchemin */
  --nimble-bg-secondary: #e8e0c8;    /* Fond légèrement plus foncé */
  --nimble-border: #8b7355;          /* Bordure marron */
  --nimble-border-light: #c4b998;    /* Bordure claire */
  
  /* Texte */
  --nimble-text-primary: #2c2416;    /* Texte principal (marron foncé) */
  --nimble-text-secondary: #5c4a32;  /* Texte secondaire */
  --nimble-text-accent: #8b4513;     /* Accent (titres) */
  
  /* Header */
  --nimble-header-bg: #d4c5a9;       /* Fond du header */
  --nimble-header-border: #8b7355;   /* Bordure header */
  
  /* Passive banner */
  --nimble-passive-bg: #e0d5b8;      /* Fond bandeau passive */
  --nimble-passive-border: #c4b998;  /* Bordure passive */
  
  /* Stats badges */
  --nimble-hp-color: #c41e3a;        /* Couleur HP (rouge) */
  --nimble-armor-color: #4a5568;     /* Couleur armure (gris) */
  
  /* Icônes */
  --nimble-heart-icon: "❤️";
  --nimble-shield-icon: "🛡️";
}
```

### Structure HTML Générée

```html
<div class="nimble-statblock">
  <!-- Header -->
  <div class="nimble-header">
    <span class="nimble-name">Bandit Assassin</span>
    <span class="nimble-level">Lvl 2</span>
    <span class="nimble-hp">
      <span class="nimble-icon">❤️</span>24
    </span>
    <span class="nimble-armor">
      <span class="nimble-icon">🛡️</span>M
    </span>
  </div>
  
  <!-- Stats secondaires (optionnel) -->
  <div class="nimble-stats">
    <span class="nimble-speed">Speed: 6</span>
    <span class="nimble-saves">Saves: STR+, INT-</span>
  </div>
  
  <!-- Passives -->
  <div class="nimble-passives">
    <div class="nimble-passive-item">
      <span class="nimble-ability-name">Parry.</span>
      <span class="nimble-ability-desc">Treat attacks against you that roll 2 as a miss.</span>
    </div>
  </div>
  
  <!-- Séparateur -->
  <div class="nimble-divider"></div>
  
  <!-- Actions -->
  <div class="nimble-actions">
    <div class="nimble-action-item">
      <span class="nimble-ability-name">Poison Blade (2x).</span>
      <span class="nimble-ability-desc">1d8+4, on damage: Dazed</span>
    </div>
  </div>
</div>
```

### Styles CSS Détaillés

```css
/* Container principal */
.nimble-statblock {
  font-family: 'Crimson Text', 'Georgia', serif;
  background: var(--nimble-bg-primary);
  border: 2px solid var(--nimble-border);
  border-radius: 8px;
  max-width: 400px;
  margin: 1em 0;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

/* Header avec nom et stats principales */
.nimble-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: var(--nimble-header-bg);
  border-bottom: 2px solid var(--nimble-header-border);
}

.nimble-name {
  font-family: 'Cinzel', 'Times New Roman', serif;
  font-weight: 700;
  font-size: 1.4em;
  color: var(--nimble-text-primary);
  flex-grow: 1;
  /* Style small caps pour le nom */
  font-variant: small-caps;
  letter-spacing: 0.05em;
}

.nimble-level {
  font-size: 0.85em;
  color: var(--nimble-text-secondary);
  font-style: italic;
}

.nimble-hp, .nimble-armor {
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.05);
}

.nimble-hp {
  color: var(--nimble-hp-color);
}

.nimble-armor {
  color: var(--nimble-armor-color);
}

/* Section passives - style bannière/ruban */
.nimble-passives {
  background: var(--nimble-passive-bg);
  padding: 8px 16px;
  border-top: 1px solid var(--nimble-passive-border);
  border-bottom: 1px solid var(--nimble-passive-border);
  /* Effet de ruban avec pseudo-éléments */
  position: relative;
  margin: 0 -8px;
  padding-left: 24px;
  padding-right: 24px;
}

.nimble-passives::before,
.nimble-passives::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  width: 16px;
  background: var(--nimble-passive-bg);
}

.nimble-passives::before {
  left: 0;
  clip-path: polygon(100% 0, 100% 100%, 0 50%);
}

.nimble-passives::after {
  right: 0;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}

/* Section actions */
.nimble-actions {
  padding: 12px 16px;
}

/* Nom des capacités */
.nimble-ability-name {
  font-weight: 700;
  color: var(--nimble-text-primary);
}

/* Description des capacités */
.nimble-ability-desc {
  color: var(--nimble-text-secondary);
}

/* Items de capacité */
.nimble-passive-item,
.nimble-action-item {
  margin-bottom: 6px;
  line-height: 1.4;
}

.nimble-passive-item:last-child,
.nimble-action-item:last-child {
  margin-bottom: 0;
}

/* Section multi-actions */
.nimble-actions-intro {
  font-style: italic;
  color: var(--nimble-text-secondary);
  margin-bottom: 8px;
  text-transform: uppercase;
  font-size: 0.85em;
  letter-spacing: 0.05em;
}

/* Stats secondaires */
.nimble-stats {
  display: flex;
  gap: 16px;
  padding: 8px 16px;
  font-size: 0.9em;
  color: var(--nimble-text-secondary);
  border-bottom: 1px dashed var(--nimble-border-light);
}

/* Monstres légendaires */
.nimble-statblock.legendary {
  border-color: #8b4513;
  box-shadow: 0 0 0 2px #d4af37, 0 4px 12px rgba(0, 0, 0, 0.2);
}

.nimble-statblock.legendary .nimble-header {
  background: linear-gradient(135deg, #d4c5a9 0%, #e8d4a8 100%);
}

.nimble-legendary-badge {
  background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%);
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.75em;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

/* Phases légendaires */
.nimble-phase {
  border-left: 3px solid;
  padding-left: 12px;
  margin: 8px 16px;
}

.nimble-phase.bloodied {
  border-color: #c41e3a;
}

.nimble-phase.last-stand {
  border-color: #2c2416;
}

.nimble-phase-title {
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.8em;
  letter-spacing: 0.1em;
  margin-bottom: 4px;
}
```

---

## 🔧 Architecture du Plugin

### Structure des Fichiers

```
obsidian-nimble-statblock/
├── manifest.json
├── package.json
├── tsconfig.json
├── esbuild.config.mjs
├── src/
│   ├── main.ts              # Point d'entrée du plugin
│   ├── parser.ts            # Parse le YAML du code block
│   ├── renderer.ts          # Génère le HTML du statblock
│   ├── types.ts             # Interfaces TypeScript
│   └── styles.ts            # Styles CSS en JS
├── styles.css               # Styles CSS du plugin
└── README.md
```

### Fichier manifest.json

```json
{
  "id": "nimble-statblock",
  "name": "Nimble Statblock",
  "version": "1.0.0",
  "minAppVersion": "1.0.0",
  "description": "Render Nimble TTRPG monster statblocks in your notes",
  "author": "Your Name",
  "authorUrl": "https://github.com/yourusername",
  "isDesktopOnly": false
}
```

### Types TypeScript (types.ts)

```typescript
export interface NimbleAbility {
  name: string;
  description: string;
  uses?: string;      // "2x", "3/day", etc.
  damage?: string;    // "1d8+4"
  effect?: string;    // "on damage: Dazed"
}

export interface NimbleActions {
  mode: 'single' | 'multi';
  intro?: string;
  list: (string | NimbleAbility)[];
}

export interface NimbleStatblock {
  // Required fields
  name: string;
  
  // Optional basic stats
  level?: string | number;
  hp?: number;
  armor?: 'none' | '-' | 'L' | 'M' | 'H';
  speed?: number;
  saves?: string;
  
  // Abilities
  passives?: (string | NimbleAbility)[];
  actions?: NimbleActions | (string | NimbleAbility)[];
  
  // Legendary monster fields
  legendary?: boolean;
  legendary_resistances?: number;
  bloodied?: (string | NimbleAbility)[];
  last_stand?: (string | NimbleAbility)[];
}

export interface ParseResult {
  success: boolean;
  data?: NimbleStatblock;
  error?: string;
}
```

### Parser (parser.ts)

```typescript
import { parseYaml } from 'obsidian';
import { NimbleStatblock, NimbleAbility, ParseResult } from './types';

export function parseStatblock(source: string): ParseResult {
  try {
    const data = parseYaml(source) as NimbleStatblock;
    
    if (!data.name) {
      return {
        success: false,
        error: 'Missing required field: name'
      };
    }
    
    // Normalize armor values
    if (data.armor) {
      data.armor = normalizeArmor(data.armor);
    }
    
    // Parse string-format abilities
    if (data.passives) {
      data.passives = data.passives.map(parseAbilityString);
    }
    
    if (data.actions) {
      if (Array.isArray(data.actions)) {
        data.actions = {
          mode: 'single',
          list: data.actions.map(parseAbilityString)
        };
      } else if (data.actions.list) {
        data.actions.list = data.actions.list.map(parseAbilityString);
      }
    }
    
    return { success: true, data };
  } catch (e) {
    return {
      success: false,
      error: `YAML parse error: ${e.message}`
    };
  }
}

function normalizeArmor(armor: any): NimbleStatblock['armor'] {
  const value = String(armor).toUpperCase();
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

function parseAbilityString(ability: string | NimbleAbility): NimbleAbility {
  if (typeof ability !== 'string') {
    return ability;
  }
  
  // Parse format: "Name (uses). damage, effect"
  // Example: "Poison Blade (2x). 1d8+4, on damage: Dazed"
  const match = ability.match(/^([^.(]+)(?:\s*\(([^)]+)\))?\.\s*(.*)$/);
  
  if (match) {
    const [, name, uses, rest] = match;
    return {
      name: name.trim(),
      uses: uses?.trim(),
      description: rest.trim()
    };
  }
  
  // Simple format: "Name. Description"
  const simpleMatch = ability.match(/^([^.]+)\.\s*(.*)$/);
  if (simpleMatch) {
    return {
      name: simpleMatch[1].trim(),
      description: simpleMatch[2].trim()
    };
  }
  
  // Fallback: entire string is description
  return {
    name: '',
    description: ability
  };
}
```

### Renderer (renderer.ts)

```typescript
import { NimbleStatblock, NimbleAbility } from './types';

export function renderStatblock(data: NimbleStatblock, container: HTMLElement): void {
  // Clear container
  container.empty();
  
  // Main container
  const statblock = container.createDiv({
    cls: `nimble-statblock ${data.legendary ? 'legendary' : ''}`
  });
  
  // Header
  renderHeader(data, statblock);
  
  // Secondary stats (speed, saves)
  if (data.speed || data.saves) {
    renderStats(data, statblock);
  }
  
  // Passives
  if (data.passives && data.passives.length > 0) {
    renderPassives(data.passives, statblock);
  }
  
  // Actions
  if (data.actions) {
    renderActions(data.actions, statblock);
  }
  
  // Legendary phases
  if (data.legendary) {
    if (data.bloodied && data.bloodied.length > 0) {
      renderPhase('Bloodied', data.bloodied, statblock);
    }
    if (data.last_stand && data.last_stand.length > 0) {
      renderPhase('Last Stand', data.last_stand, statblock);
    }
  }
}

function renderHeader(data: NimbleStatblock, parent: HTMLElement): void {
  const header = parent.createDiv({ cls: 'nimble-header' });
  
  // Name
  header.createSpan({ cls: 'nimble-name', text: data.name });
  
  // Level
  if (data.level !== undefined) {
    const levelText = typeof data.level === 'number' 
      ? `Lvl ${data.level}` 
      : `Lvl ${data.level}`;
    header.createSpan({ cls: 'nimble-level', text: levelText });
  }
  
  // HP
  if (data.hp !== undefined) {
    const hp = header.createSpan({ cls: 'nimble-hp' });
    hp.createSpan({ cls: 'nimble-icon', text: '❤️' });
    hp.createSpan({ text: String(data.hp) });
  }
  
  // Armor
  if (data.armor && data.armor !== '-') {
    const armor = header.createSpan({ cls: 'nimble-armor' });
    armor.createSpan({ cls: 'nimble-icon', text: '🛡️' });
    armor.createSpan({ text: data.armor });
  }
  
  // Legendary badge
  if (data.legendary) {
    header.createSpan({ cls: 'nimble-legendary-badge', text: 'Legendary' });
  }
}

function renderStats(data: NimbleStatblock, parent: HTMLElement): void {
  const stats = parent.createDiv({ cls: 'nimble-stats' });
  
  if (data.speed) {
    stats.createSpan({ cls: 'nimble-speed', text: `Speed: ${data.speed}` });
  }
  
  if (data.saves) {
    stats.createSpan({ cls: 'nimble-saves', text: `Saves: ${data.saves}` });
  }
}

function renderPassives(passives: NimbleAbility[], parent: HTMLElement): void {
  const section = parent.createDiv({ cls: 'nimble-passives' });
  
  for (const ability of passives) {
    renderAbility(ability, section, 'nimble-passive-item');
  }
}

function renderActions(
  actions: { mode: string; intro?: string; list: NimbleAbility[] },
  parent: HTMLElement
): void {
  const section = parent.createDiv({ cls: 'nimble-actions' });
  
  // Multi-action intro
  if (actions.mode === 'multi' && actions.intro) {
    section.createDiv({
      cls: 'nimble-actions-intro',
      text: actions.intro
    });
  }
  
  for (const ability of actions.list) {
    renderAbility(ability, section, 'nimble-action-item');
  }
}

function renderAbility(
  ability: NimbleAbility,
  parent: HTMLElement,
  cls: string
): void {
  const item = parent.createDiv({ cls });
  
  // Name with optional uses
  let nameText = ability.name;
  if (ability.uses) {
    nameText += ` (${ability.uses})`;
  }
  if (nameText) {
    nameText += '.';
  }
  
  if (nameText.trim()) {
    item.createSpan({ cls: 'nimble-ability-name', text: nameText + ' ' });
  }
  
  // Description
  if (ability.description) {
    item.createSpan({ cls: 'nimble-ability-desc', text: ability.description });
  }
}

function renderPhase(
  title: string,
  abilities: NimbleAbility[],
  parent: HTMLElement
): void {
  const phase = parent.createDiv({
    cls: `nimble-phase ${title.toLowerCase().replace(' ', '-')}`
  });
  
  phase.createDiv({ cls: 'nimble-phase-title', text: title });
  
  for (const ability of abilities) {
    renderAbility(ability, phase, 'nimble-ability-item');
  }
}
```

### Main Plugin (main.ts)

```typescript
import { Plugin } from 'obsidian';
import { parseStatblock } from './parser';
import { renderStatblock } from './renderer';

export default class NimbleStatblockPlugin extends Plugin {
  async onload() {
    console.log('Loading Nimble Statblock plugin');
    
    // Register the code block processor
    this.registerMarkdownCodeBlockProcessor(
      'nimble-statblock',
      (source, el, ctx) => {
        const result = parseStatblock(source);
        
        if (result.success && result.data) {
          renderStatblock(result.data, el);
        } else {
          // Render error message
          const errorDiv = el.createDiv({ cls: 'nimble-error' });
          errorDiv.createEl('strong', { text: 'Nimble Statblock Error: ' });
          errorDiv.createSpan({ text: result.error || 'Unknown error' });
        }
      }
    );
  }
  
  onunload() {
    console.log('Unloading Nimble Statblock plugin');
  }
}
```

---

## 📚 Exemples d'Utilisation

### Exemple 1 : Monstre Simple

````markdown
```nimble-statblock
name: Goblin Scout
level: 1
hp: 12
armor: L
speed: 6
saves: DEX+

passives:
  - "Nimble Escape. Can Disengage or Hide as a bonus action."

actions:
  - "Shortbow. 1d6+2 piercing damage."
  - "Scimitar. 1d6+1 slashing damage."
```
````

### Exemple 2 : Monstre avec Multi-Actions

````markdown
```nimble-statblock
name: Bandit Captain
level: 3
hp: 45
armor: M
speed: 6
saves: STR+, CHA+

passives:
  - "Pack Tactics. Advantage on attacks when ally is adjacent to target."

actions:
  mode: multi
  intro: "Choose two:"
  list:
    - "Longsword. 1d8+3 slashing damage."
    - "Dagger Throw. 1d4+3 piercing damage, range 4."
    - "Rally. One ally within 6 squares gains advantage on their next attack."
```
````

### Exemple 3 : Monstre Légendaire

````markdown
```nimble-statblock
name: Ancient Red Dragon
level: 10
hp: 200
armor: H
speed: 8
saves: STR+, WILL+
legendary: true
legendary_resistances: 3

passives:
  - "Frightful Presence. Enemies within 12 squares must save or be Frightened."
  - "Fire Immunity. Immune to fire damage."

actions:
  mode: multi
  intro: "After each hero's turn, choose one:"
  list:
    - "Bite. 2d10+8 piercing damage."
    - "Claw (2x). 2d6+8 slashing damage."
    - "Fire Breath (Recharge 5-6). 18d6 fire damage in a 12-square cone."

bloodied:
  - "Enraged. +4 to all damage rolls."
  - "Wing Attack. All creatures within 3 squares take 2d6 bludgeoning and are knocked prone."

last_stand:
  - "Death Throes. When reduced to 0 HP, explodes. All creatures within 6 squares take 10d6 fire damage."
```
````

---

## 🚀 Instructions d'Installation pour les Développeurs

### Prérequis
- Node.js (v16+)
- npm ou yarn
- Obsidian (pour tester)

### Setup du Projet

```bash
# Cloner le template de plugin Obsidian
git clone https://github.com/obsidianmd/obsidian-sample-plugin.git obsidian-nimble-statblock
cd obsidian-nimble-statblock

# Installer les dépendances
npm install

# Installer js-yaml pour parser le YAML
npm install js-yaml
npm install --save-dev @types/js-yaml

# Build
npm run build
```

### Test dans Obsidian

1. Créer un dossier `.obsidian/plugins/nimble-statblock/` dans votre vault
2. Copier `main.js`, `manifest.json`, et `styles.css` dans ce dossier
3. Activer le plugin dans les paramètres d'Obsidian
4. Créer une note avec un code block `nimble-statblock`

---

## ✅ Checklist d'Implémentation

### Phase 1 : Base
- [ ] Setup du projet avec le template Obsidian
- [ ] Implémenter le parser YAML basique
- [ ] Implémenter le renderer HTML basique
- [ ] Ajouter les styles CSS de base
- [ ] Tester avec un statblock simple

### Phase 2 : Fonctionnalités Complètes
- [ ] Support complet des passives
- [ ] Support des actions simples et multi
- [ ] Gestion des erreurs avec messages clairs
- [ ] Styles pour monstres réguliers

### Phase 3 : Monstres Légendaires
- [ ] Support du flag `legendary`
- [ ] Phases Bloodied et Last Stand
- [ ] Styles spéciaux pour légendaires
- [ ] Résistances légendaires

### Phase 4 : Polish
- [ ] Thème sombre compatible
- [ ] Options de personnalisation (settings)
- [ ] Documentation utilisateur
- [ ] Publication sur la communauté Obsidian

---

## 🎯 Notes Additionnelles

### Compatibilité Thème Sombre

Le plugin devrait détecter le thème d'Obsidian et ajuster les couleurs :

```css
.theme-dark .nimble-statblock {
  --nimble-bg-primary: #2d2a24;
  --nimble-bg-secondary: #3d3830;
  --nimble-border: #6b5d4d;
  --nimble-text-primary: #e8e0d0;
  --nimble-text-secondary: #b8a890;
  /* ... autres ajustements */
}
```

### Settings Optionnels

Le plugin pourrait offrir des options comme :
- Largeur maximale du statblock
- Afficher/masquer les icônes emoji
- Thème de couleurs personnalisé
- Police personnalisée

### Export

Considérer l'ajout d'une fonction d'export vers :
- Image PNG (comme nimbrew.net)
- JSON pour import/export
- Markdown formaté

---

*Document créé pour servir de spécification complète pour l'implémentation du plugin Obsidian Nimble Statblock.*
