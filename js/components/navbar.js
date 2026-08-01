/**
 * Wadifa Builder - Navbar Component Manager
 * Header UI controls, theme toggling, language dropdown, undo/redo triggers, export actions.
 */

import { store } from '../state.js';
import { i18n } from '../i18n/engine.js';
import { modalManager } from './modal.js';
import { showToast } from '../utils/dom.js';
import { exportStateAsJSON, importStateFromJSON } from '../utils/storage.js';

export class NavbarManager {
  constructor() {
    this.attachEvents();
  }

  attachEvents() {
    // Language Switcher
    const langSelect = document.getElementById('lang-selector');
    if (langSelect) {
      langSelect.addEventListener('change', (e) => {
        const lang = e.target.value;
        store.updateState({ activeLanguage: lang });
        i18n.setLanguage(lang);
      });
    }

    // Theme Switcher Toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const currentTheme = store.getState().theme;
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        store.updateState({ theme: newTheme });
      });
    }

    // Tab Switcher (Resume vs Cover Letter)
    const tabBtns = document.querySelectorAll('.document-type-tabs .tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const docType = btn.getAttribute('data-type');
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        store.updateState({ activeDocType: docType });
      });
    });

    // Action Triggers
    document.getElementById('btn-undo')?.addEventListener('click', () => store.undo());
    document.getElementById('btn-redo')?.addEventListener('click', () => store.redo());
    
    document.getElementById('btn-load-sample')?.addEventListener('click', () => {
      const currentLang = store.getState().activeLanguage;
      store.loadSampleData(currentLang);
      showToast('Sample data loaded!', 'success');
    });

    document.getElementById('btn-reset')?.addEventListener('click', () => {
      if (confirm('Are you sure you want to clear all form fields?')) {
        store.resetForm();
        showToast('Form cleared.', 'info');
      }
    });

    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const state = store.getState();
      exportStateAsJSON(state, `wadifa-backup-${state.activeDocType}.json`);
      showToast('Data exported to JSON!', 'success');
    });

    document.getElementById('btn-import-json')?.addEventListener('click', () => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'application/json';
      input.onchange = async (e) => {
        if (e.target.files[0]) {
          try {
            const data = await importStateFromJSON(e.target.files[0]);
            store.updateState(() => data);
            showToast('JSON imported successfully!', 'success');
          } catch (err) {
            showToast('Invalid JSON file.', 'danger');
          }
        }
      };
      input.click();
    });

    document.getElementById('btn-download-pdf')?.addEventListener('click', () => {
      modalManager.openDownloadModal();
    });

    // Content modal triggers
    document.getElementById('link-guide-resume')?.addEventListener('click', (e) => {
      e.preventDefault();
      modalManager.showGuide('resume');
    });
    document.getElementById('link-guide-morocco')?.addEventListener('click', (e) => {
      e.preventDefault();
      modalManager.showGuide('morocco');
    });
    document.getElementById('link-faq')?.addEventListener('click', (e) => {
      e.preventDefault();
      modalManager.showGuide('faq');
    });
    document.getElementById('link-privacy')?.addEventListener('click', (e) => {
      e.preventDefault();
      modalManager.showGuide('privacy');
    });
  }
}

export const navbarManager = new NavbarManager();
