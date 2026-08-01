/**
 * Wadifa Builder - DOM Helper Utilities v3.0
 */

/**
 * Creates a debounced function that delays execution.
 * @param {Function} func 
 * @param {number} wait 
 * @returns {Function}
 */
export function debounce(func, wait = 150) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Shorthand document.querySelector
 * @param {string} selector 
 * @param {Element} [context=document] 
 * @returns {Element|null}
 */
export function $(selector, context = document) {
  return context.querySelector(selector);
}

/**
 * Shorthand document.querySelectorAll
 * @param {string} selector 
 * @param {Element} [context=document] 
 * @returns {NodeListOf<Element>}
 */
export function $$(selector, context = document) {
  return context.querySelectorAll(selector);
}

const TOAST_ICONS = {
  success: '✅',
  error:   '❌',
  danger:  '❌',
  warning: '⚠️',
  info:    'ℹ️'
};

/**
 * Shows a temporary toast notification.
 * @param {string} message 
 * @param {'info'|'success'|'warning'|'error'|'danger'} [type='info'] 
 * @param {number} [duration=3200] 
 */
export function showToast(message, type = 'info', duration = 3200) {
  // Normalize 'danger' → 'error' for CSS class
  const cssType = type === 'danger' ? 'error' : type;

  const container = document.getElementById('toast-container')
    || (() => {
      const el = document.createElement('div');
      el.id = 'toast-container';
      el.className = 'toast-container';
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
      return el;
    })();

  const toast = document.createElement('div');
  toast.className = `toast ${cssType}`;
  toast.innerHTML = `
    <span class="toast-icon">${TOAST_ICONS[type] || 'ℹ️'}</span>
    <span class="toast-text">${message}</span>
  `;

  container.appendChild(toast);

  // Auto-remove
  setTimeout(() => {
    toast.classList.add('exiting');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}
