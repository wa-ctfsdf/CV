/**
 * Wadifa Builder - Application Entry Point (ES2023 Module)
 * Initializes i18n engine, state listeners, responsive view toggles, and component managers.
 */

import { store } from './state.js';
import { i18n } from './i18n/engine.js';
import { formBuilder } from './components/form-builder.js';
import { livePreview } from './components/live-preview.js';
import { navbarManager } from './components/navbar.js';
import { photoCropper } from './components/photo-cropper.js';
import { modalManager } from './components/modal.js';
import { adsManager } from './components/ads.js';

class App {
  constructor() {
    this.init();
  }

  init() {
    document.addEventListener('DOMContentLoaded', () => {
      // 1. Initialize Active Language & RTL/LTR
      const state = store.getState();
      i18n.setLanguage(state.activeLanguage || 'ar');

      // 2. Set Theme Attribute
      if (state.theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      }

      // 3. Initialize Mobile View Switcher
      this.initMobileViewToggle();

      console.log('🚀 Wadifa Builder initialized successfully!');
    });
  }

  initMobileViewToggle() {
    const editBtn = document.getElementById('mobile-view-edit');
    const previewBtn = document.getElementById('mobile-view-preview');
    const sidebar = document.querySelector('.builder-sidebar');
    const previewPane = document.querySelector('.preview-pane');

    if (!editBtn || !previewBtn || !sidebar || !previewPane) return;

    editBtn.addEventListener('click', () => {
      editBtn.classList.add('active');
      previewBtn.classList.remove('active');
      sidebar.classList.remove('mobile-hidden');
      previewPane.classList.add('mobile-hidden');
    });

    previewBtn.addEventListener('click', () => {
      previewBtn.classList.add('active');
      editBtn.classList.remove('active');
      previewPane.classList.remove('mobile-hidden');
      sidebar.classList.add('mobile-hidden');
    });
  }
}

new App();
