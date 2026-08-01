/**
 * Wadifa Builder - AdSense Manager v3.0
 * Handles auto ads + manual ad slot initialization without duplicate push errors.
 */

class AdsManager {
  constructor() {
    this._initialized = false;
  }

  initAll() {
    if (this._initialized) return;
    this._initialized = true;

    // Wait for adsbygoogle script to be ready
    const tryInit = () => {
      if (typeof window.adsbygoogle !== 'undefined') {
        // Push all static ins elements that haven't been initialized yet
        const slots = document.querySelectorAll('ins.adsbygoogle:not([data-ad-status])');
        slots.forEach(slot => {
          try {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
          } catch (e) {
            // Ignore duplicate push errors
          }
        });
      } else {
        setTimeout(tryInit, 500);
      }
    };

    // Delay to allow async script to load
    setTimeout(tryInit, 800);
  }

  /**
   * Push a single newly injected ad slot (e.g. inserted by preview renderer).
   * @param {HTMLElement} insEl 
   */
  pushSlot(insEl) {
    if (!insEl || insEl.getAttribute('data-ad-status')) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {}
  }
}

export const adsManager = new AdsManager();
