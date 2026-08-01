/**
 * Wadifa Builder - Security & Sanitization Utilities
 * Prevents XSS injection in dynamic HTML string templates.
 */

/**
 * Escapes special HTML characters to prevent XSS.
 * @param {string|number} str - Unsafe user input.
 * @returns {string} Safe HTML entity escaped string.
 */
export function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Sanitizes multi-line text by escaping HTML and converting newlines to <br> tags safely.
 * @param {string} text 
 * @returns {string}
 */
export function formatTextWithNewlines(text) {
  if (!text) return '';
  const escaped = escapeHTML(text);
  return escaped.replace(/\n/g, '<br>');
}

/**
 * Converts bulleted lines into an HTML list safely.
 * @param {string} text 
 * @returns {string}
 */
export function formatBullets(text) {
  if (!text) return '';
  const lines = text.split('\n').filter(line => line.trim().length > 0);
  if (lines.length === 0) return '';
  
  const itemsHTML = lines
    .map(line => `<li>${escapeHTML(line.replace(/^[•\-*]\s*/, ''))}</li>`)
    .join('');
    
  return `<ul class="bullet-list">${itemsHTML}</ul>`;
}
