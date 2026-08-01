/**
 * Wadifa Builder - Google AdSense Integration Engine
 * Publisher ID: ca-pub-3618365568004987
 * Slot 1: 4314248288
 * Slot 2: 6778567856
 */

const PUBLISHER_ID = 'ca-pub-3618365568004987';

export class AdSenseManager {
  constructor() {
    this.scriptLoaded = false;
    this.initScript();
  }

  initScript() {
    if (document.querySelector(`script[src*="${PUBLISHER_ID}"]`)) {
      this.scriptLoaded = true;
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUBLISHER_ID}`;
    script.crossOrigin = 'anonymous';
    
    script.onload = () => {
      this.scriptLoaded = true;
      this.pushAds();
    };

    script.onerror = () => {
      console.warn('AdSense script failed to load (AdBlock active or offline mode). Rendering fallback UI.');
      this.renderFallbackPlaceholders();
    };

    document.head.appendChild(script);
  }

  pushAds() {
    try {
      const ads = document.querySelectorAll('.adsbygoogle:not([data-adsbygoogle-status])');
      ads.forEach(() => {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      });
    } catch (err) {
      console.warn('AdSense push error:', err);
    }
  }

  renderFallbackPlaceholders() {
    const boxes = document.querySelectorAll('.adsense-box');
    boxes.forEach(box => {
      if (!box.querySelector('.ad-fallback-msg')) {
        box.innerHTML = `<span class="ad-fallback-msg">Advertisement • Wadifa Builder Free Tier</span>`;
      }
    });
  }
}

export const adsManager = new AdSenseManager();
