/**
 * Standard Cover Letter Renderer
 */
import { escapeHTML, formatTextWithNewlines } from '../utils/sanitize.js';

export function renderStandardCL(data) {
  const cl = data.coverLetter;

  return `
    <div class="tpl-cl-standard">
      <header class="sender-header">
        <div class="sender-name">${escapeHTML(cl.senderName || 'Your Name')}</div>
        <div class="sender-title">${escapeHTML(cl.senderTitle || 'Your Title')}</div>
        <div class="sender-meta">
          ${cl.senderEmail ? `<span>📧 ${escapeHTML(cl.senderEmail)}</span>` : ''}
          ${cl.senderPhone ? `<span>📱 ${escapeHTML(cl.senderPhone)}</span>` : ''}
          ${cl.senderAddress ? `<span>📍 ${escapeHTML(cl.senderAddress)}</span>` : ''}
        </div>
      </header>

      <div class="letter-meta-grid">
        <div class="recipient-info">
          <div class="recipient-name">${escapeHTML(cl.recipientName || 'Hiring Manager / Recipient')}</div>
          <div>${escapeHTML(cl.recipientOrg || 'Company Name')}</div>
          <div>${escapeHTML(cl.recipientAddress || 'Company Address')}</div>
        </div>
        <div class="letter-date">${escapeHTML(cl.date || 'Date')}</div>
      </div>

      ${cl.subject ? `<div class="letter-subject">${escapeHTML(cl.subject)}</div>` : ''}

      <div class="letter-body">
        ${formatTextWithNewlines(cl.body || 'Letter content goes here...')}
      </div>

      <div class="letter-signature avoid-page-break">
        <div class="signature-valediction">${escapeHTML(cl.signOff || 'Sincerely,')}</div>
        <div class="signature-name">${escapeHTML(cl.senderName || 'Your Name')}</div>
      </div>
    </div>
  `;
}
