/**
 * Wadifa Builder - Application Entry Point v3.0
 * Handles App lifecycle, browser language auto-detection, URL popstate navigation,
 * mobile view toggle, and component bootstrap.
 */

import { store }        from './state.js';
import { i18n }         from './i18n/engine.js';
import { formBuilder }  from './components/form-builder.js';
import { livePreview }  from './components/live-preview.js';
import { navbarManager } from './components/navbar.js';
import { photoCropper } from './components/photo-cropper.js';
import { aiAssistant }  from './components/ai-assistant.js';
import { adsManager }   from './components/ads.js';

class App {
  constructor() {
    document.readyState === 'loading'
      ? document.addEventListener('DOMContentLoaded', () => this.init())
      : this.init();
  }

  init() {
    // ── 1. Determine Initial Language ─────────────────────────────────────────
    const initialLang = i18n.determineInitialLanguage();
    i18n.setLanguage(initialLang, false);

    // Sync state
    const state = store.getState();
    if (state.activeLanguage !== initialLang) {
      store.updateState({ activeLanguage: initialLang }, false);
    }

    // Sync lang selector
    const langSelect = document.getElementById('lang-selector');
    if (langSelect) langSelect.value = initialLang;

    // Browser Back/Forward
    window.addEventListener('popstate', () => {
      const lang = i18n.determineInitialLanguage();
      i18n.setLanguage(lang, false);
      store.updateState({ activeLanguage: lang }, false);
      if (langSelect) langSelect.value = lang;
    });

    // ── 2. Theme ──────────────────────────────────────────────────────────────
    const savedTheme = state.theme || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'dark') {
      const themeBtn = document.getElementById('theme-toggle-btn');
      themeBtn?.querySelector('.icon-sun')?.classList.add('hidden');
      themeBtn?.querySelector('.icon-moon')?.classList.remove('hidden');
    }

    // ── 3. Mobile View Toggle ─────────────────────────────────────────────────
    this.initMobileViewToggle();

    // ── 4. AdSense ────────────────────────────────────────────────────────────
    adsManager.initAll();

    // ── 5. Document Type Tab sync from state ──────────────────────────────────
    const activeTab = document.querySelector(`.doc-tab[data-type="${state.activeDocType}"]`);
    if (activeTab) {
      document.querySelectorAll('.doc-tab').forEach(b => b.classList.remove('active'));
      activeTab.classList.add('active');
    }

    console.log(`🌐 Wadifa Builder v3 initialized [Lang:${initialLang} | Dir:${i18n.dict?.dir || 'rtl'} | Theme:${savedTheme}]`);
  }

  initMobileViewToggle() {
    const editBtn      = document.getElementById('mobile-view-edit');
    const previewBtn   = document.getElementById('mobile-view-preview');
    const sidebar      = document.querySelector('.builder-sidebar');
    const previewPane  = document.querySelector('.preview-pane');

    if (!editBtn || !previewBtn || !sidebar || !previewPane) return;

    // Initial state: show sidebar, hide preview
    previewPane.style.display = 'none';

    editBtn.addEventListener('click', () => {
      editBtn.classList.add('active');   editBtn.setAttribute('aria-pressed', 'true');
      previewBtn.classList.remove('active'); previewBtn.setAttribute('aria-pressed', 'false');
      sidebar.style.display = '';
      previewPane.style.display = 'none';
    });

    previewBtn.addEventListener('click', () => {
      previewBtn.classList.add('active'); previewBtn.setAttribute('aria-pressed', 'true');
      editBtn.classList.remove('active'); editBtn.setAttribute('aria-pressed', 'false');
      previewPane.style.display = '';
      sidebar.style.display = 'none';
    });

    // On resize > 768: always show both
    const mq = window.matchMedia('(min-width: 769px)');
    const onResize = (e) => {
      if (e.matches) {
        sidebar.style.display = '';
        previewPane.style.display = '';
      }
    };
    mq.addEventListener('change', onResize);
  }
}

new App();
