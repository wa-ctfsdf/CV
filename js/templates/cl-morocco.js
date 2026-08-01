/**
 * Moroccan Public Competition Cover Letter Renderer (Lettre de Motivation Concours / طلب خطي)
 */
import { escapeHTML, formatTextWithNewlines } from '../utils/sanitize.js';

export function renderMoroccoCL(data) {
  const cl = data.coverLetter;

  return `
    <div class="tpl-cl-morocco">
      <div class="morocco-header-grid">
        <div class="applicant-box">
          <div class="applicant-name">${escapeHTML(cl.senderName || 'الاسم الكامل')}</div>
          ${cl.cin ? `<div class="applicant-cin">رقم بطاقة التعريف الوطنية: ${escapeHTML(cl.cin)}</div>` : ''}
          ${cl.senderAddress ? `<div>العنوان: ${escapeHTML(cl.senderAddress)}</div>` : ''}
          ${cl.senderPhone ? `<div>الهاتف: ${escapeHTML(cl.senderPhone)}</div>` : ''}
          ${cl.senderEmail ? `<div>البريد الإلكتروني: ${escapeHTML(cl.senderEmail)}</div>` : ''}
        </div>

        <div class="recipient-box">
          <div class="destinataire-title">${escapeHTML(cl.recipientTitle || 'إلى السيد: مدير المؤسسة')}</div>
        </div>
      </div>

      <div class="location-date-row">
        ${escapeHTML(cl.locationDate || 'المكان والتاريخ')}
      </div>

      ${cl.subject ? `<div class="administrative-object">${escapeHTML(cl.subject)}</div>` : ''}
      ${cl.reference ? `<div class="administrative-reference">${escapeHTML(cl.reference)}</div>` : ''}

      <div class="morocco-body">
        ${formatTextWithNewlines(cl.body || 'نص الطلب الخطي...')}
      </div>

      ${cl.attachments ? `
        <div class="attachments-section avoid-page-break">
          <div class="attachments-title">الوثائق المرفقة (Pièces Jointes):</div>
          <div>${formatTextWithNewlines(cl.attachments)}</div>
        </div>
      ` : ''}

      <div class="signature-box avoid-page-break">
        <div class="signature-content">
          <div class="sig-title">الإمضاء:</div>
          <div class="sig-name">${escapeHTML(cl.senderName || '')}</div>
        </div>
      </div>
    </div>
  `;
}
