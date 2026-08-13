# Nimble Statblock

An Obsidian plugin for rendering **Nimble TTRPG** monster statblocks directly in your notes.

## Features

- Render beautiful statblock cards using simple YAML in code blocks
- Support for regular and legendary monsters
- Dark theme compatible
- Fantasy/parchment visual style inspired by [nimbrew.net](https://nimbrew.net/statblock-generic)

## Installation

### Manual Installation

1. Download the latest release (`main.js`, `manifest.json`, `styles.css`)
2. Create a folder in your vault: `.obsidian/plugins/nimble-statblock/`
3. Copy the downloaded files into this folder
4. Restart Obsidian and enable the plugin in Settings > Community Plugins

### Building from Source

```bash
# Clone the repository
git clone <repository-url>
cd obsidian-nimble-statblock

# Install dependencies
npm install

# Build the plugin
npm run build
```

## Usage

Create a code block with the `nimble-statblock` language tag and define your monster using YAML:

### Basic Monster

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

### Monster with Multi-Actions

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

### Legendary Monster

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

## YAML Reference

### Basic Fields

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `name` | string | Monster name (required) | `"Goblin Scout"` |
| `level` | number/string | Monster level | `2` or `"1/2"` |
| `hp` | number | Hit points | `24` |
| `armor` | string | Armor type: `-`, `L`, `M`, `H` | `"M"` |
| `speed` | number | Movement speed in squares | `6` |
| `saves` | string | Save bonuses/penalties | `"STR+, INT-"` |

### Armor Types

- `-` or `none`: No armor
- `L` (Light): AC 0-13
- `M` (Medium): AC 14-17, ignores damage modifiers
- `H` (Heavy): AC 18+, half damage

### Saves

- `STR`, `DEX`, `INT`, `WIS`, `CHA`, `WILL`
- Add `+` for advantage, `-` for disadvantage

### Abilities Format

Abilities (passives, actions, phases) can be written as:

**String format:**
```yaml
passives:
  - "Parry. Treat attacks against you that roll 2 as a miss."
  - "Poison Blade (2x). 1d8+4, on damage: Dazed"
```

**Object format:**
```yaml
passives:
  - name: Parry
    description: Treat attacks against you that roll 2 as a miss.
  - name: Poison Blade
    uses: 2x
    description: "1d8+4, on damage: Dazed"
```

### Legendary Fields

| Field | Type | Description |
|-------|------|-------------|
| `legendary` | boolean | Mark as legendary monster |
| `legendary_resistances` | number | Number of resistances per day |
| `bloodied` | array | Abilities gained at 50% HP |
| `last_stand` | array | Abilities gained at 0 HP |

## Development

```bash
# Watch mode (auto-rebuild on changes)
npm run dev

# Production build
npm run build
```

## License

MIT License
