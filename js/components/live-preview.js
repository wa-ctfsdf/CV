/**
 * Wadifa Builder - Live Preview & Pagination Engine
 * Real-time template rendering, zoom controls, and visual page-break calculator.
 */

import { store } from '../state.js';
import { compileTemplate } from '../templates/index.js';

export class LivePreviewManager {
  constructor() {
    this.container = document.getElementById('preview-pane-container');
    this.zoomScale = 1.0;
    this.init();
  }

  init() {
    store.subscribe((state) => this.render(state));
    this.render(store.getState());
  }

  render(state) {
    if (!this.container) return;

    const compiledHTML = compileTemplate(state);
    const fontSizeClass = `font-size-${state.fontSize || 'normal'}`;

    this.container.innerHTML = `
      <div class="preview-toolbar">
        <div class="zoom-controls">
          <button class="btn btn-secondary btn-sm btn-icon" id="zoom-out-btn" title="Zoom Out">🔍-</button>
          <span class="zoom-level-indicator" id="zoom-value">${Math.round(this.zoomScale * 100)}%</span>
          <button class="btn btn-secondary btn-sm btn-icon" id="zoom-in-btn" title="Zoom In">🔍+</button>
          <button class="btn btn-ghost btn-sm" id="zoom-reset-btn">Reset</button>
        </div>
        <div style="font-size:0.85rem; color:var(--text-muted);">
          A4 • 300 DPI Vector PDF Ready
        </div>
      </div>

      <div class="paper-wrapper" style="transform: scale(${this.zoomScale});">
        <div class="document-paper ${fontSizeClass}" style="--doc-accent: ${state.accentColor};">
          ${compiledHTML}
        </div>
      </div>
    `;

    this.attachZoomEvents();
    this.calculatePageBreaks();
  }

  attachZoomEvents() {
    const zoomIn = document.getElementById('zoom-in-btn');
    const zoomOut = document.getElementById('zoom-out-btn');
    const zoomReset = document.getElementById('zoom-reset-btn');

    if (zoomIn) {
      zoomIn.addEventListener('click', () => {
        if (this.zoomScale < 1.6) {
          this.zoomScale += 0.1;
          this.updateZoomDisplay();
        }
      });
    }

    if (zoomOut) {
      zoomOut.addEventListener('click', () => {
        if (this.zoomScale > 0.5) {
          this.zoomScale -= 0.1;
          this.updateZoomDisplay();
        }
      });
    }

    if (zoomReset) {
      zoomReset.addEventListener('click', () => {
        this.zoomScale = 1.0;
        this.updateZoomDisplay();
      });
    }
  }

  updateZoomDisplay() {
    const wrapper = this.container.querySelector('.paper-wrapper');
    const val = this.container.querySelector('#zoom-value');
    if (wrapper) wrapper.style.transform = `scale(${this.zoomScale})`;
    if (val) val.textContent = `${Math.round(this.zoomScale * 100)}%`;
  }

  calculatePageBreaks() {
    const paper = this.container.querySelector('.document-paper');
    if (!paper) return;

    // Remove old page break lines
    const oldLines = paper.querySelectorAll('.page-break-line');
    oldLines.forEach(line => line.remove());

    // A4 height in pixels at 96 DPI screen resolution is approximately 1123px (297mm)
    const a4HeightPx = 1123;
    const totalHeight = paper.scrollHeight;

    if (totalHeight > a4HeightPx) {
      const pageCount = Math.floor(totalHeight / a4HeightPx);
      for (let i = 1; i <= pageCount; i++) {
        const breakLine = document.createElement('div');
        breakLine.className = 'page-break-line';
        breakLine.style.top = `${i * a4HeightPx}px`;
        paper.appendChild(breakLine);
      }
    }
  }
}

export const livePreview = new LivePreviewManager();
