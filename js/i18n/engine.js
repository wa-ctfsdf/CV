/**
 * Wadifa Builder - Centralized Internationalization (i18n) Engine
 * Dynamically updates DOM elements, document attributes (lang, dir), and provides string lookups.
 */

import ar from './ar.js';
import fr from './fr.js';
import en from './en.js';
import de from './de.js';
import es from './es.js';

const dictionaries = { ar, fr, en, de, es };

class I18nEngine {
  constructor() {
    this.currentLang = 'ar'; // Default language: Arabic
    this.dict = dictionaries[this.currentLang];
  }

  /**
   * Sets the active language and updates the document root attributes.
   * @param {'ar'|'fr'|'en'|'de'|'es'} lang 
   */
  setLanguage(lang) {
    if (!dictionaries[lang]) {
      console.warn(`Language '${lang}' not supported, falling back to 'ar'.`);
      lang = 'ar';
    }

    this.currentLang = lang;
    this.dict = dictionaries[lang];

    // Update document HTML attributes
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', this.dict.dir || 'ltr');

    // Re-translate all static UI elements with data-i18n attributes
    this.updateDOM();
  }

  /**
   * Translates a dot-notated key (e.g. "nav.downloadPdf").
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
   * Scans document for elements with data-i18n attribute and updates their text content.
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
