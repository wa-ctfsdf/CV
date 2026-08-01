/**
 * Wadifa Builder - Canva-style Template Gallery Component
 * Provides visual, interactive template selection with real-time live preview.
 */

import { store } from '../state.js';
import { TEMPLATE_REGISTRY } from '../templates/registry.js';

export class TemplateGalleryManager {
  constructor() {
    this.container = null;
    this.init();
  }

  init() {
    store.subscribe((state) => this.render(state));
  }

  mount(targetElement) {
    this.container = targetElement;
    this.render(store.getState());
  }

  render(state) {
    if (!this.container) return;

    const docType = state.activeDocType || 'resume';
    const activeId = state.activeTemplateId;

    // Filter registry items matching active doc type
    const templates = Object.values(TEMPLATE_REGISTRY).filter(t => t.type === docType);

    this.container.innerHTML = `
      <div class="template-gallery-container">
        <div class="gallery-header">
          <span class="gallery-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            ${docType === 'resume' ? 'اختر قالب السيرة الذاتية' : 'اختر قالب رسالة الدافع'}
          </span>
          <span class="gallery-count">${templates.length} قوالب عالمية</span>
        </div>

        <div class="gallery-cards-grid">
          ${templates.map(t => {
            const isActive = t.id === activeId || (!activeId && t.id.includes('chron'));
            return `
              <div class="template-card ${isActive ? 'active' : ''}" data-template-id="${t.id}" tabIndex="0" role="button" aria-pressed="${isActive}">
                <div class="card-preview-mini" style="border-top-color: ${t.color || '#2563eb'};">
                  <div class="mini-paper">
                    <div class="mini-line header-line" style="background:${t.color || '#2563eb'}"></div>
                    <div class="mini-line body-line"></div>
                    <div class="mini-line body-line short"></div>
                    <div class="mini-line body-line"></div>
                  </div>
                  ${t.badge ? `<span class="template-badge" style="background:${t.color}">${t.badge}</span>` : ''}
                  ${isActive ? `<span class="active-check-icon">✓</span>` : ''}
                </div>
                <div class="template-card-info">
                  <div class="template-name-ar">${t.nameAr || t.name}</div>
                  <div class="template-name-en">${t.name}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    this.attachEvents();
  }

  attachEvents() {
    if (!this.container) return;

    this.container.querySelectorAll('.template-card').forEach(card => {
      card.addEventListener('click', () => {
        const templateId = card.dataset.templateId;
        if (!templateId) return;

        // Also sync legacy state fields for backward compatibility
        const isCover = templateId.startsWith('tpl-cl-');
        const legacyType = templateId.replace('tpl-resume-', '').replace('tpl-cl-', '');

        if (isCover) {
          store.updateState({
            activeTemplateId: templateId,
            coverLetterTemplate: legacyType,
            coverLetter: { ...store.getState().coverLetter, type: legacyType }
          });
        } else {
          store.updateState({
            activeTemplateId: templateId,
            resumeTemplate: legacyType
          });
        }
      });
    });
  }
}

export const templateGallery = new TemplateGalleryManager();
