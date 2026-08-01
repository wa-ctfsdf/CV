/**
 * Wadifa Builder - Modal Dialog Manager
 * Controls generic modal popups (Guides, FAQ, Legal, Download with AdSense)
 */

import { generatePDF } from '../utils/pdf-exporter.js';
import { showToast } from '../utils/dom.js';
import { store } from '../state.js';

export class ModalManager {
  constructor() {
    this.createDownloadModalDOM();
    this.createContentModalDOM();
    this.attachEvents();
  }

  createDownloadModalDOM() {
    const modalHTML = `
      <div class="modal-overlay" id="download-ad-modal">
        <div class="modal-container" style="max-width:550px;">
          <div class="modal-header">
            <h3 class="modal-title">🎉 Your Document is Ready for Export</h3>
            <button class="modal-close" class="close-download-modal">&times;</button>
          </div>
          <div class="modal-body" style="text-align:center;">
            <p style="margin-bottom:1rem; color:#475569;">
              Wadifa Builder generates <strong>high-definition 300 DPI vector PDFs</strong> completely free.
            </p>

            <!-- AdSense Download Modal Slot -->
            <div class="adsense-box">
              <ins class="adsbygoogle"
                   style="display:block; width:100%; height:90px;"
                   data-ad-client="ca-pub-3618365568004987"
                   data-ad-slot="4314248288"
                   data-ad-format="horizontal"></ins>
            </div>
            
            <p style="font-size:0.8rem; color:#94a3b8; margin-top:0.75rem;">
              Clicking below will download your ATS-optimized A4 document directly to your device.
            </p>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary close-download-modal">Cancel</button>
            <button class="btn btn-primary btn-lg" id="trigger-pdf-download">
              📥 Download High-Quality PDF
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  createContentModalDOM() {
    const modalHTML = `
      <div class="modal-overlay" id="content-modal">
        <div class="modal-container" style="max-width:700px;">
          <div class="modal-header">
            <h3 class="modal-title" id="content-modal-title">Guide / Policy</h3>
            <button class="modal-close" id="content-modal-close">&times;</button>
          </div>
          <div class="modal-body" id="content-modal-body">
            <!-- Dynamic HTML Content injected here -->
          </div>
          <div class="modal-footer">
            <button class="btn btn-primary" id="content-modal-ok">Close</button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  attachEvents() {
    // Download Modal Listeners
    const downloadModal = document.getElementById('download-ad-modal');
    const closeBtns = downloadModal.querySelectorAll('.close-download-modal');
    closeBtns.forEach(btn => btn.addEventListener('click', () => downloadModal.classList.remove('active')));

    const downloadTrigger = document.getElementById('trigger-pdf-download');
    downloadTrigger.addEventListener('click', async () => {
      downloadModal.classList.remove('active');
      showToast('Generating PDF... Please wait a few seconds.', 'info', 4000);
      
      const paperEl = document.querySelector('.document-paper');
      const state = store.getState();
      const name = state.resume.personal.fullName || state.coverLetter.senderName || 'Wadifa-CV';
      const filename = `${name.replace(/\s+/g, '_')}_${state.activeDocType}.pdf`;

      try {
        await generatePDF(paperEl, filename);
        showToast('PDF downloaded successfully!', 'success');
      } catch (err) {
        showToast('Failed to generate PDF. Please try browser Print option (Ctrl+P).', 'danger');
      }
    });

    // Content Modal Listeners
    const contentModal = document.getElementById('content-modal');
    document.getElementById('content-modal-close').addEventListener('click', () => contentModal.classList.remove('active'));
    document.getElementById('content-modal-ok').addEventListener('click', () => contentModal.classList.remove('active'));
  }

  openDownloadModal() {
    document.getElementById('download-ad-modal').classList.add('active');
  }

  openContentModal(title, bodyHTML) {
    document.getElementById('content-modal-title').textContent = title;
    document.getElementById('content-modal-body').innerHTML = bodyHTML;
    document.getElementById('content-modal-active') || document.getElementById('content-modal').classList.add('active');
  }

  showGuide(type) {
    let title = '';
    let body = '';

    if (type === 'resume') {
      title = '📖 ATS Resume Writing Guide';
      body = `
        <h4>1. Quantify Your Achievements</h4>
        <p>Instead of listing vague responsibilities, use metric-driven impact bullets (e.g., "Increased sales by 35% in 6 months").</p>
        <h4 style="margin-top:1rem;">2. Use Standard Section Headers</h4>
        <p>ATS scanners parse titles like <strong>Experience</strong>, <strong>Education</strong>, and <strong>Skills</strong> seamlessly.</p>
        <h4 style="margin-top:1rem;">3. ATS Keyword Matching</h4>
        <p>Incorporate exact keywords from the target job posting into your experience bullets.</p>
      `;
    } else if (type === 'morocco') {
      title = '🇲🇦 Moroccan Public Sector Concours Guide (دليل مباراة الوظيفة العمومية)';
      body = `
        <h4>الضوابط التنسيقية للطلب الخطي للمباراة العمومية بالمغرب:</h4>
        <ul>
          <li>تحديد الجهة الموجه إليها الطلب بدقة (مثلاً: إلى السيد مدير المركز الجهوي للاستثمار / السيد وزير الصحة).</li>
          <li>ذكر رقم بطاقة التعريف الوطنية (CIN).</li>
          <li>الإشارة الدقيقة لموضوع المباراة والإعلان المرجعي وتاريخه.</li>
          <li>استخدام العبارات الإدارية الرسمية المعتمدة (سلام تام بوجود مولانا الإمام... وتقبلوا فائق عبارات التقدير والاحترام).</li>
          <li>إرفاق لائحة الوثائق المكونة لملف الترشيح.</li>
        </ul>
      `;
    } else if (type === 'privacy') {
      title = '🔒 Privacy Policy & Data Security';
      body = `
        <p><strong>100% Client-Side Privacy:</strong> Wadifa Builder does not possess any backend servers or databases. All your data (personal information, work history, photo) resides exclusively within your browser's local storage.</p>
        <p>No user data is ever transmitted, analyzed, or shared with third parties.</p>
      `;
    } else if (type === 'faq') {
      title = '❓ Frequently Asked Questions (FAQ)';
      body = `
        <h4>Is Wadifa Builder free?</h4>
        <p>Yes, 100% free with unlimited high-resolution PDF exports.</p>
        <h4 style="margin-top:1rem;">Are the resumes ATS-friendly?</h4>
        <p>Yes, all layout structures produce text-selectable elements with standard markup ideal for ATS software.</p>
      `;
    }

    this.openContentModal(title, body);
  }
}

export const modalManager = new ModalManager();
