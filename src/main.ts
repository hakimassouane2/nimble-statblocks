import { Plugin, FileSystemAdapter } from 'obsidian';
import { parseStatblock } from './parser';
import { renderStatblock, renderError } from './renderer';

export default class NimbleStatblockPlugin extends Plugin {
  private fontStyleEl: HTMLStyleElement | null = null;

  async onload() {
    console.log('Loading Nimble Statblock plugin');
    
    // Load custom fonts
    this.loadFonts();
    
    // Register the code block processor for 'nimble' blocks
    this.registerMarkdownCodeBlockProcessor(
      'nimble',
      (source, el, ctx) => {
        this.processStatblock(source, el);
      }
    );
  }
  
  /**
   * Load custom fonts from the plugin's fonts directory
   */
  private loadFonts(): void {
    const adapter = this.app.vault.adapter;
    
    // Only works with FileSystemAdapter (desktop)
    if (!(adapter instanceof FileSystemAdapter)) {
      console.warn('Nimble Statblock: Cannot load custom fonts on mobile');
      return;
    }
    
    const pluginDir = this.manifest.dir;
    if (!pluginDir) {
      console.warn('Nimble Statblock: Plugin directory not found');
      return;
    }
    
    // Get resource paths for fonts
    const beaufortItalicPath = adapter.getResourcePath(`${pluginDir}/fonts/Beaufort/BeaufortforLOL-HeavyItalic.ttf`);
    const beaufortRegularPath = adapter.getResourcePath(`${pluginDir}/fonts/Beaufort/BeaufortforLOL-Heavy.ttf`);
    const robotoCondensedPath = adapter.getResourcePath(`${pluginDir}/fonts/Roboto_Condensed/RobotoCondensed-VariableFont_wght.ttf`);
    
    // Create @font-face CSS
    const fontCSS = `
      @font-face {
        font-family: 'Beaufort';
        src: url('${beaufortItalicPath}') format('truetype');
        font-weight: 900;
        font-style: italic;
      }
      
      @font-face {
        font-family: 'Beaufort';
        src: url('${beaufortRegularPath}') format('truetype');
        font-weight: 900;
        font-style: normal;
      }
      
      @font-face {
        font-family: 'Roboto Condensed';
        src: url('${robotoCondensedPath}') format('truetype');
        font-weight: 100 900;
        font-style: normal;
      }
    `;
    
    // Inject font styles into document head
    this.fontStyleEl = document.createElement('style');
    this.fontStyleEl.id = 'nimble-statblock-fonts';
    this.fontStyleEl.textContent = fontCSS;
    document.head.appendChild(this.fontStyleEl);
    
    console.log('Nimble Statblock: Fonts loaded');
  }
  
  /**
   * Process a nimble-statblock code block
   */
  private processStatblock(source: string, container: HTMLElement): void {
    const result = parseStatblock(source);
    
    if (result.success && result.data) {
      renderStatblock(result.data, container);
    } else {
      renderError(result.error || 'Unknown error occurred', container);
    }
  }
  
  onunload() {
    console.log('Unloading Nimble Statblock plugin');
    
    // Clean up font styles
    if (this.fontStyleEl) {
      this.fontStyleEl.remove();
      this.fontStyleEl = null;
    }
  }
}
