/**
 * Wadifa Builder - Navbar Component Manager v3.0
 * Header UI controls, theme toggling, language dropdown, undo/redo, import/export, AI Assistant.
 */

import { store } from '../state.js';
import { i18n } from '../i18n/engine.js';
import { aiAssistant } from './ai-assistant.js';
import { showToast } from '../utils/dom.js';
import { exportStateAsJSON, importStateFromJSON } from '../utils/storage.js';
import { exportToPDF } from '../utils/pdf-exporter.js';

export class NavbarManager {
  constructor() {
    this.attachEvents();
    store.subscribe((state) => this.syncUndoRedoState(state));
  }

  attachEvents() {
    // ─── Language Switcher ───────────────────────────────────────────────────
    const langSelect = document.getElementById('lang-selector');
    if (langSelect) {
      langSelect.addEventListener('change', (e) => {
        const lang = e.target.value;
        store.updateState({ activeLanguage: lang }, false);
        i18n.setLanguage(lang);
      });
    }

    // ─── Theme Toggle ────────────────────────────────────────────────────────
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const currentTheme = store.getState().theme;
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        store.updateState({ theme: newTheme }, false);
        // Toggle icons
        themeBtn.querySelector('.icon-sun')?.classList.toggle('hidden', newTheme === 'dark');
        themeBtn.querySelector('.icon-moon')?.classList.toggle('hidden', newTheme !== 'dark');
      });
    }

    // ─── Document Type Tabs ──────────────────────────────────────────────────
    document.querySelectorAll('.doc-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const docType = btn.dataset.type;
        document.querySelectorAll('.doc-tab').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        store.updateState({ activeDocType: docType });
      });
    });

    // ─── AI Assistant ────────────────────────────────────────────────────────
    document.getElementById('btn-ai-assistant')?.addEventListener('click', () => {
      const state = store.getState();
      aiAssistant.show('summary', state.resume?.personal?.title || '');
    });

    // ─── Undo / Redo ─────────────────────────────────────────────────────────
    document.getElementById('btn-undo')?.addEventListener('click', () => {
      store.undo();
      showToast('Undo ↩', 'info');
    });
    document.getElementById('btn-redo')?.addEventListener('click', () => {
      store.redo();
      showToast('Redo ↪', 'info');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key === 'z') {
        e.preventDefault();
        store.undo();
        showToast('Undo ↩', 'info');
      } else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.shiftKey && e.key === 'z'))) {
        e.preventDefault();
        store.redo();
        showToast('Redo ↪', 'info');
      }
    });

    // ─── Load Sample Data ────────────────────────────────────────────────────
    document.getElementById('btn-load-sample')?.addEventListener('click', () => {
      const lang = store.getState().activeLanguage;
      store.loadSampleData(lang);
      showToast(i18n.t('toasts.sampleLoaded') || 'Sample data loaded!', 'success');
    });

    // ─── Export JSON ─────────────────────────────────────────────────────────
    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const state = store.getState();
      exportStateAsJSON(state, `wadifa-cv-${new Date().toISOString().slice(0,10)}.json`);
      showToast(i18n.t('toasts.exported') || 'Saved to JSON!', 'success');
    });

    // ─── Import JSON ─────────────────────────────────────────────────────────
    document.getElementById('btn-import-json')?.addEventListener('click', () => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'application/json';
      input.onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const data = await importStateFromJSON(file);
          store.updateState(() => data);
          showToast(i18n.t('toasts.imported') || 'JSON imported!', 'success');
        } catch (err) {
          showToast('Invalid JSON file.', 'error');
        }
      };
      input.click();
    });

    // ─── Download PDF ────────────────────────────────────────────────────────
    const setupPdfBtn = (id) => {
      document.getElementById(id)?.addEventListener('click', async () => {
        const paper = document.getElementById('a4-paper');
        if (!paper) {
          showToast('No document found!', 'error');
          return;
        }
        const state = store.getState();
        const name  = state.activeDocType === 'resume'
          ? `${state.resume?.personal?.fullName || 'resume'}-CV.pdf`
          : `${state.coverLetter?.senderName || 'cover-letter'}-CL.pdf`;

        showToast('Generating PDF...', 'info');
        try {
          await exportToPDF(paper, name);
          showToast('PDF downloaded!', 'success');
        } catch(e) {
          showToast('PDF generation failed.', 'error');
        }
      });
    };

    setupPdfBtn('btn-download-pdf');
    setupPdfBtn('mobile-download-pdf');
  }

  syncUndoRedoState(state) {
    const undoBtn = document.getElementById('btn-undo');
    const redoBtn = document.getElementById('btn-redo');
    if (undoBtn) undoBtn.disabled = !store.canUndo();
    if (redoBtn) redoBtn.disabled = !store.canRedo();
  }
}

export const navbarManager = new NavbarManager();
