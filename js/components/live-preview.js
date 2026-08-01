/**
 * Wadifa Builder - Live Preview & Pagination Engine v3.0
 * Real-time template rendering, zoom controls, and visual page-break calculator.
 */

import { store } from '../state.js';
import { compileTemplate } from '../templates/index.js';
import { exportToPDF } from '../utils/pdf-exporter.js';
import { showToast } from '../utils/dom.js';

const ZOOM_STEPS = [50, 75, 100, 125];
const A4_HEIGHT_MM = 297;

export class LivePreviewManager {
  constructor() {
    this.container   = document.getElementById('preview-pane-container');
    this.zoom        = 100;
    this.isFirstRender = true;
    this.init();
  }

  init() {
    if (!this.container) return;
    store.subscribe((state) => this.render(state));
    this.render(store.getState());
  }

  render(state) {
    if (!this.container) return;

    const html = compileTemplate(state);
    const accentColor  = state.accentColor  || '#2563eb';
    const fontFamily   = state.fontFamily   || "'Outfit','Inter',sans-serif";

    // Build toolbar
    const zoomBtns = ZOOM_STEPS.map(z => `
      <button class="pz-btn${this.zoom === z ? ' active' : ''}" data-zoom="${z}">${z}%</button>
    `).join('');

    this.container.innerHTML = `
      <!-- Preview Toolbar -->
      <div class="preview-toolbar">
        <span class="preview-toolbar-label">A4 Preview</span>
        <div class="preview-zoom-group">
          <button class="pz-btn" id="pz-minus" title="Zoom out">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
          <span class="pz-value" id="pz-val">${this.zoom}%</span>
          <button class="pz-btn" id="pz-plus" title="Zoom in">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
        ${zoomBtns}
        <div class="preview-toolbar-actions">
          <span class="preview-page-info">A4 • 300 DPI • PDF Ready</span>
        </div>
      </div>

      <!-- Canvas -->
      <div class="preview-canvas-wrap" id="preview-canvas-wrap" data-zoom="${this.zoom}">
        <div class="a4-paper" id="a4-paper" style="--doc-accent:${accentColor};--doc-font-family:${fontFamily};">
          ${html}
        </div>

        <!-- Ad between pages placeholder -->
        <div class="preview-ad-slot" aria-label="Advertisement">
          <ins class="adsbygoogle"
               style="display:block;"
               data-ad-client="ca-pub-3618365568004987"
               data-ad-slot="7234156789"
               data-ad-format="horizontal"
               data-full-width-responsive="true"></ins>
        </div>
      </div>
    `;

    this.attachToolbarEvents();
    this.applyZoom(this.zoom);
    this.markPageBreaks();

    // Init AdSense for newly injected ad
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch(e){}

    if (this.isFirstRender) {
      this.isFirstRender = false;
      this.container.querySelector('.preview-canvas-wrap')?.classList.add('animate-fade-in');
    }
  }

  attachToolbarEvents() {
    // Zoom step buttons
    this.container.querySelectorAll('[data-zoom]').forEach(btn => {
      const z = parseInt(btn.dataset.zoom, 10);
      if (isNaN(z)) return;
      btn.addEventListener('click', () => this.applyZoom(z));
    });

    // +/- buttons
    this.container.querySelector('#pz-minus')?.addEventListener('click', () => {
      const idx = ZOOM_STEPS.indexOf(this.zoom);
      if (idx > 0) this.applyZoom(ZOOM_STEPS[idx - 1]);
    });
    this.container.querySelector('#pz-plus')?.addEventListener('click', () => {
      const idx = ZOOM_STEPS.indexOf(this.zoom);
      if (idx < ZOOM_STEPS.length - 1) this.applyZoom(ZOOM_STEPS[idx + 1]);
    });
  }

  applyZoom(zoom) {
    this.zoom = zoom;
    const wrap = this.container.querySelector('#preview-canvas-wrap');
    const paper = this.container.querySelector('#a4-paper');
    const valEl = this.container.querySelector('#pz-val');

    if (wrap) wrap.setAttribute('data-zoom', zoom);
    if (valEl) valEl.textContent = `${zoom}%`;

    // Apply scale transform
    const scale = zoom / 100;
    if (paper) {
      paper.style.transform = `scale(${scale})`;
      // Compensate height so canvas doesn't collapse
      const naturalH = 297; // mm value reference; rendered height varies
      paper.style.marginBottom = `calc(${naturalH}mm * ${scale - 1})`;
    }

    // Update active state on zoom buttons
    this.container.querySelectorAll('[data-zoom]').forEach(btn => {
      const bz = parseInt(btn.dataset.zoom, 10);
      btn.classList.toggle('active', bz === zoom);
    });
  }

  markPageBreaks() {
    const paper = this.container.querySelector('#a4-paper');
    if (!paper) return;

    // Remove old guides
    paper.querySelectorAll('.page-break-guide').forEach(el => el.remove());

    // 1 CSS pixel ≈ 0.2646mm at 96dpi → A4 = 297mm = 1122.52px
    const a4PxAt96 = 297 / 0.2646;
    const totalH = paper.scrollHeight;

    if (totalH > a4PxAt96) {
      const pages = Math.floor(totalH / a4PxAt96);
      for (let p = 1; p <= pages; p++) {
        const guide = document.createElement('div');
        guide.className = 'page-break-guide';
        guide.style.top = `${p * a4PxAt96}px`;
        guide.setAttribute('data-page', p + 1);
        paper.appendChild(guide);
      }
    }
  }
}

export const livePreview = new LivePreviewManager();
