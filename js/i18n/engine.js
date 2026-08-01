/**
 * Wadifa Builder - Centralized Internationalization (i18n) & Routing Engine
 * Supports: Browser Language Auto-Detection, Dynamic URL Routing (?lang=ar), RTL/LTR, DOM Translating.
 */

import ar from './ar.js';
import fr from './fr.js';
import en from './en.js';
import de from './de.js';
import es from './es.js';

const dictionaries = { ar, fr, en, de, es };

class I18nEngine {
  constructor() {
    this.currentLang = this.determineInitialLanguage();
    this.dict = dictionaries[this.currentLang];
  }

  /**
   * Determines initial language from URL parameter first, then browser/device language.
   * @returns {'ar'|'fr'|'en'|'de'|'es'}
   */
  determineInitialLanguage() {
    // 1. Check URL search param (?lang=xx)
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    if (langParam && dictionaries[langParam]) {
      return langParam;
    }

    // 2. Check browser / device language preference (navigator.languages)
    const userLangs = navigator.languages || [navigator.language || navigator.userLanguage];
    for (const rawLang of userLangs) {
      if (!rawLang) continue;
      const code = rawLang.split('-')[0].toLowerCase();
      if (dictionaries[code]) {
        return code;
      }
    }

    // Default to Arabic
    return 'ar';
  }

  /**
   * Sets active language, updates URL route query param, document attributes, and DOM labels.
   * @param {'ar'|'fr'|'en'|'de'|'es'} lang 
   * @param {boolean} [updateURL=true] 
   */
  setLanguage(lang, updateURL = true) {
    if (!dictionaries[lang]) {
      console.warn(`Language '${lang}' not supported, falling back to 'ar'.`);
      lang = 'ar';
    }

    this.currentLang = lang;
    this.dict = dictionaries[lang];

    // Update HTML root attributes
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', this.dict.dir || 'ltr');

    // Sync URL search parameter without reloading page
    if (updateURL) {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.pushState({ lang }, '', url.toString());
    }

    // Translate DOM elements
    this.updateDOM();
  }

  /**
   * Dynamic translation string lookup.
   * @param {string} key 
   * @param {string} [fallback=''] 
   * @returns {string}
   */
  t(key, fallback = '') {
    const keys = key.split('.');
    let value = this.dict;
    
    for (const k of keys) {
      if (value && value[k] !== undefined) {
        value = value[k];
      } else {
        return fallback || key;
      }
    }
    
    return value;
  }

  /**
   * Scans DOM and applies dynamic i18n text content.
   */
  updateDOM() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translated = this.t(key);
      if (translated) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          if (el.hasAttribute('placeholder')) {
            el.setAttribute('placeholder', translated);
          }
        } else {
          el.textContent = translated;
        }
      }
    });

    const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    placeholders.forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const translated = this.t(key);
      if (translated) {
        el.setAttribute('placeholder', translated);
      }
    });
  }
}

export const i18n = new I18nEngine();
