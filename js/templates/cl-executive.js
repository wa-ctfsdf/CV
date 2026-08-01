/**
 * Private Sector Executive Cover Letter Renderer
 */
import { escapeHTML, formatTextWithNewlines } from '../utils/sanitize.js';

export function renderExecutiveCL(data) {
  const cl = data.coverLetter;

  return `
    <div class="tpl-cl-executive">
      <header class="executive-header-bar">
        <div>
          <h1>${escapeHTML(cl.senderName || 'Your Name')}</h1>
          <div class="tagline">${escapeHTML(cl.senderTitle || 'Executive Professional')}</div>
        </div>
        <div style="font-size:0.85rem; text-align:right;">
          ${cl.senderEmail ? `<div>${escapeHTML(cl.senderEmail)}</div>` : ''}
          ${cl.senderPhone ? `<div>${escapeHTML(cl.senderPhone)}</div>` : ''}
        </div>
      </header>

      <div class="exec-meta-grid">
        <div>
          <strong>To:</strong> ${escapeHTML(cl.recipientName || 'Hiring Decision Maker')}<br>
          ${escapeHTML(cl.recipientOrg || 'Company Name')}<br>
          ${escapeHTML(cl.recipientAddress || '')}
        </div>
        <div style="text-align:right;">
          ${escapeHTML(cl.date || '')}
        </div>
      </div>

      ${cl.subject ? `<div class="exec-subject">${escapeHTML(cl.subject)}</div>` : ''}

      <div class="exec-body">
        ${formatTextWithNewlines(cl.body || 'Cover letter body text...')}
      </div>

      <div class="exec-footer avoid-page-break">
        <div>
          <div style="font-weight:600; margin-bottom:1.5rem;">${escapeHTML(cl.signOff || 'Sincerely,')}</div>
          <div style="font-weight:800; font-size:1.1rem;">${escapeHTML(cl.senderName || '')}</div>
        </div>
      </div>
    </div>
  `;
}
