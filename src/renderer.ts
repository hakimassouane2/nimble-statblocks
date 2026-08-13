import { NimbleStatblock, NimbleAbility, NimbleActions, NimblePhase } from './types';

// SVG Icons (Font Awesome 6 - Solid)
const ICON_HEART = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"/></svg>`;
const ICON_SHIELD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256 0c4.6 0 9.2 1 13.4 2.9L457.7 82.8c22 9.3 38.4 31 38.3 57.2c-.5 99.2-41.3 280.7-213.6 363.2c-16.7 8-36.1 8-52.8 0C57.3 420.7 16.5 239.2 16 140c-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.8 1 251.4 0 256 0z"/></svg>`;
const ICON_STAR = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>`;
const ICON_ANGLES_RIGHT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M470.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 256 265.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160zm-352 160l160-160c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L210.7 256 73.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0z"/></svg>`;

/**
 * Create an icon element with inline SVG
 */
function createIcon(parent: HTMLElement, svgContent: string, cls: string): void {
  const iconSpan = parent.createSpan({ cls });
  iconSpan.innerHTML = svgContent;
}

/**
 * Render a statblock to HTML - matching exact Nimble structure
 */
export function renderStatblock(data: NimbleStatblock, container: HTMLElement): void {
  container.empty();
  
  // Main card container
  const card = container.createDiv({ cls: 'nimble-card' });
  
  // Statblock container
  const statblock = card.createDiv({
    cls: `nimble-statblock${data.legendary ? ' legendary' : ''}`
  });
  
  // Detail zone (content layer)
  const detailZone = statblock.createDiv({ cls: 'nimble-detail-zone' });
  
  // Top section (name, level, stats)
  renderDetailTop(data, detailZone);
  
  // Passives section (with ribbon background)
  if (data.passives && data.passives.length > 0) {
    renderPassives(data.passives, detailZone);
  }
  
  // Actions section
  if (data.actions && data.actions.list.length > 0) {
    renderActions(data.actions, detailZone);
  }
  
  // Bloodied and Last Stand phases (can appear on any monster)
  if (data.bloodied || data.last_stand) {
    // Divider before phases
    detailZone.createDiv({ cls: 'nimble-phase-divider' });
    
    if (data.bloodied) {
      renderLegendaryPhase('ENSANGLANTÉ :', 'bloodied', data.bloodied, detailZone);
    }
    if (data.last_stand) {
      renderLegendaryPhase('DERNIER SOUFFLE :', 'last-stand', data.last_stand, detailZone);
    }
  }
  
  // Background layer
  renderBackground(statblock);
}

/**
 * Render the top detail section - Name/Level on left, Stats on right
 */
function renderDetailTop(data: NimbleStatblock, parent: HTMLElement): void {
  const detailTop = parent.createDiv({ cls: 'nimble-detail-top' });
  
  // LEFT: Header info (level/type on top, name below, flavor under)
  const headerLeft = detailTop.createDiv({ cls: 'nimble-header-left' });
  
  // Line 1: Level and/or Type (small text on top)
  const hasTypeLine = data.type || data.level !== undefined;
  if (hasTypeLine) {
    let typeLine = '';
    if (data.legendary && data.type) {
      // Legendary format: "Type Solo de niveau X"
      typeLine = data.type;
      if (data.level !== undefined) {
        typeLine += ` de niveau ${data.level}`;
      }
    } else {
      // Standard format: "Niv X Type"
      if (data.level !== undefined) {
        typeLine = `Niv ${data.level}`;
      }
      if (data.type) {
        typeLine = typeLine ? `${typeLine} ${data.type}` : data.type;
      }
    }
    headerLeft.createDiv({ cls: 'nimble-monster-type', text: typeLine });
  }
  
  // Line 2: Monster name (large, italic)
  headerLeft.createDiv({ cls: 'nimble-monster-name', text: data.name });
  
  // Line 3: Flavor text (if present)
  if (data.flavor) {
    headerLeft.createDiv({ cls: 'nimble-monster-flavor', text: data.flavor });
  }
  
  // RIGHT: Stats
  const headerRight = detailTop.createDiv({ cls: 'nimble-header-right' });
  
  // HP
  if (data.hp !== undefined) {
    const hpWrapper = headerRight.createDiv({ cls: 'nimble-hp' });
    createIcon(hpWrapper, ICON_HEART, 'nimble-stat-symbol');
    hpWrapper.createSpan({ text: String(data.hp) });
  }
  
  // Armor
  if (data.armor && data.armor !== '-' && data.armor !== 'none') {
    const armorWrapper = headerRight.createDiv({ cls: 'nimble-armor' });
    createIcon(armorWrapper, ICON_SHIELD, 'nimble-stat-symbol');
    armorWrapper.createSpan({ text: data.armor });
  }
  
  // Saves
  if (data.saves) {
    const savesWrapper = headerRight.createDiv({ cls: 'nimble-saves' });
    createIcon(savesWrapper, ICON_STAR, 'nimble-stat-symbol');
    savesWrapper.createSpan({ text: data.saves });
  }
  
  // Speed
  if (data.speed !== undefined) {
    const speedWrapper = headerRight.createDiv({ cls: 'nimble-speed' });
    createIcon(speedWrapper, ICON_ANGLES_RIGHT, 'nimble-stat-symbol');
    speedWrapper.createSpan({ text: String(data.speed) });
  }
}

/**
 * Render passives section with ribbon background
 */
function renderPassives(passives: NimbleAbility[], parent: HTMLElement): void {
  const section = parent.createDiv({ cls: 'nimble-detail-passives' });
  
  // Render each passive ability
  for (const ability of passives) {
    renderAbility(ability, section);
  }
  
  // Ribbon background holder (must be after abilities for z-index)
  const bgHolder = section.createDiv({ cls: 'nimble-passive-bg-holder' });
  
  // Left arrow SVG
  const leftSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  leftSvg.setAttribute('class', 'nimble-passive-bg-point');
  leftSvg.setAttribute('width', '24px');
  leftSvg.setAttribute('height', '100%');
  leftSvg.setAttribute('viewBox', '0 0 100 50');
  leftSvg.setAttribute('preserveAspectRatio', 'none');
  leftSvg.innerHTML = '<polygon points="0,25 100,0 100,50" fill="var(--nimble-passive-bg-color)"/>';
  bgHolder.appendChild(leftSvg);
  
  // Center rect
  bgHolder.createDiv({ cls: 'nimble-passive-bg-rect' });
  
  // Right arrow SVG
  const rightSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  rightSvg.setAttribute('class', 'nimble-passive-bg-point');
  rightSvg.setAttribute('width', '24px');
  rightSvg.setAttribute('height', '100%');
  rightSvg.setAttribute('viewBox', '0 0 100 50');
  rightSvg.setAttribute('preserveAspectRatio', 'none');
  rightSvg.innerHTML = '<polygon points="100,25 0,0 0,50" fill="var(--nimble-passive-bg-color)"/>';
  bgHolder.appendChild(rightSvg);
}

/**
 * Render actions section
 */
function renderActions(actions: NimbleActions, parent: HTMLElement): void {
  const section = parent.createDiv({ cls: 'nimble-detail-actions' });
  
  // Multi-action intro text
  if (actions.mode === 'multi' && actions.intro) {
    const intro = section.createDiv({ cls: 'nimble-ability' });
    intro.createSpan({ cls: 'nimble-aname', text: 'ACTIONS: ' });
    intro.createSpan({ cls: 'nimble-adesc', text: actions.intro });
  }
  
  // Render each action
  if (actions.mode === 'multi') {
    // Bulleted list for multi-action
    const actionList = section.createDiv({ cls: 'nimble-action-list' });
    for (const ability of actions.list) {
      renderBulletedAbility(ability, actionList);
    }
  } else {
    // Standard rendering for single mode
    for (const ability of actions.list) {
      renderAbility(ability, section);
    }
  }
}

/**
 * Render an ability with a bullet point prefix
 */
function renderBulletedAbility(ability: NimbleAbility, parent: HTMLElement): void {
  const item = parent.createDiv({ cls: 'nimble-ability nimble-bulleted' });
  
  // Bullet point
  item.createSpan({ cls: 'nimble-bullet', text: '• ' });
  
  // Build name text with optional uses
  let nameText = ability.name;
  if (ability.uses) {
    nameText += ` (${ability.uses})`;
  }
  if (nameText) {
    nameText += '.';
  }
  
  if (nameText.trim()) {
    item.createSpan({ cls: 'nimble-aname', text: nameText + ' ' });
  }
  
  if (ability.description) {
    item.createSpan({ cls: 'nimble-adesc', text: ability.description });
  }
}

/**
 * Render text with markdown-style bold (**text**)
 */
function renderFormattedText(text: string, parent: HTMLElement): void {
  // Split by **bold** markers
  const parts = text.split(/\*\*([^*]+)\*\*/g);
  
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 0) {
      // Regular text
      if (parts[i]) {
        parent.appendText(parts[i]);
      }
    } else {
      // Bold text
      parent.createSpan({ cls: 'nimble-bold', text: parts[i] });
    }
  }
}

/**
 * Render a single ability
 */
function renderAbility(ability: NimbleAbility, parent: HTMLElement): void {
  const item = parent.createDiv({ cls: 'nimble-ability' });
  
  // Build name text with optional uses
  let nameText = ability.name;
  if (ability.uses) {
    nameText += ` (${ability.uses})`;
  }
  if (nameText) {
    nameText += '.';
  }
  
  if (nameText.trim()) {
    item.createSpan({ cls: 'nimble-aname', text: nameText + ' ' });
  }
  
  if (ability.description) {
    item.createSpan({ cls: 'nimble-adesc', text: ability.description });
  }
}

/**
 * Render a legendary phase section (BLOODIED / LAST STAND)
 */
function renderLegendaryPhase(
  label: string,
  cssClass: string,
  phase: NimblePhase,
  parent: HTMLElement
): void {
  const phaseDiv = parent.createDiv({ cls: `nimble-phase ${cssClass}` });
  
  // Phase content wrapper
  const content = phaseDiv.createDiv({ cls: 'nimble-phase-content' });
  
  // Label (e.g., "ENSANGLANTÉ :")
  content.createSpan({ cls: 'nimble-phase-label', text: label + ' ' });
  
  // HP threshold if specified (e.g., "À 37 PV")
  if (phase.hp !== undefined) {
    if (cssClass === 'bloodied') {
      content.createSpan({ cls: 'nimble-phase-text', text: 'À ' });
      content.createSpan({ cls: 'nimble-phase-hp', text: `${phase.hp} PV` });
    } else {
      // Last stand format: "X dégâts de plus"
      content.createSpan({ cls: 'nimble-phase-hp', text: `${phase.hp}` });
      content.createSpan({ cls: 'nimble-phase-text', text: ' dégâts de plus' });
    }
  }
  
  // Description text
  if (phase.description) {
    const descSpan = content.createSpan({ cls: 'nimble-phase-desc' });
    // Handle markdown-style bold (**text**)
    renderFormattedText(phase.description, descSpan);
  }
  
  // Additional abilities if any
  if (phase.abilities && phase.abilities.length > 0) {
    for (const ability of phase.abilities) {
      renderAbility(ability, phaseDiv);
    }
  }
}

/**
 * Render the decorative background with grid and rounded corners
 * Using CSS radial-gradient for corner cutouts (more reliable than SVG masks)
 */
function renderBackground(parent: HTMLElement): void {
  // Border grid layer (z-index: 0)
  const bg = parent.createDiv({ cls: 'nimble-statblock-bg' });
  
  // Four corners (with ::after pseudo-elements for rounded border effect)
  for (let i = 0; i < 4; i++) {
    bg.createDiv({ cls: 'nimble-bg-corner' });
  }
  
  // Four edges
  bg.createDiv({ cls: 'nimble-bg-edge-top' });
  bg.createDiv({ cls: 'nimble-bg-edge-left' });
  bg.createDiv({ cls: 'nimble-bg-edge-right' });
  bg.createDiv({ cls: 'nimble-bg-edge-bottom' });
  
  // Center
  bg.createDiv({ cls: 'nimble-bg-center' });
  
  // Fill layer (z-index: 1, covers border corners)
  // Uses CSS radial-gradient for corner cutouts
  const fill = parent.createDiv({ cls: 'nimble-bg-fill' });
  
  // Four corner divs - styled with radial-gradient in CSS
  for (let i = 0; i < 4; i++) {
    fill.createDiv({ cls: 'nimble-bg-fill-corner' });
  }
  
  // Fill edges and center
  fill.createDiv({ cls: 'nimble-bg-fill-top' });
  fill.createDiv({ cls: 'nimble-bg-fill-left' });
  fill.createDiv({ cls: 'nimble-bg-fill-right' });
  fill.createDiv({ cls: 'nimble-bg-fill-bottom' });
  fill.createDiv({ cls: 'nimble-bg-fill-center' });
}

/**
 * Render an error message
 */
export function renderError(message: string, container: HTMLElement): void {
  container.empty();
  
  const errorDiv = container.createDiv({ cls: 'nimble-error' });
  errorDiv.createEl('strong', { text: 'Nimble Statblock Error: ' });
  errorDiv.createSpan({ text: message });
}
