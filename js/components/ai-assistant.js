/**
 * Wadifa Builder - AI Writing & Content Assistant Engine (✨ AI Assistant)
 * Supports: Automated Summary Writer, Bullet Point Improver, Cover Letter Drafter, and Gemini API.
 */

import { store } from '../state.js';
import { showToast } from '../utils/dom.js';

export class AIAssistant {
  constructor() {
    this.createModalDOM();
    this.attachEvents();
  }

  createModalDOM() {
    const modalHTML = `
      <div class="modal-overlay" id="ai-assistant-modal">
        <div class="modal-container" style="max-width:620px;">
          <div class="modal-header" style="background: linear-gradient(135deg, rgba(37,99,235,0.08), rgba(139,92,246,0.08));">
            <h3 class="modal-title" style="display:flex; align-items:center; gap:0.5rem;">
              <span>✨</span> AI Writing Assistant / مساعد الذكاء الاصطناعي
            </h3>
            <button class="modal-close" id="ai-modal-close">&times;</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label">Choose AI Task / اختر مهمة الذكاء الاصطناعي</label>
              <select class="form-control" id="ai-task-select">
                <option value="summary">✨ Generate Professional Summary (صياغة ملخص مهني احترافي)</option>
                <option value="bullets">✨ Enhance Work Experience Bullets (تحسين النقاط وتوافق ATS)</option>
                <option value="morocco_cl">🇲🇦 Draft Moroccan Concours Pitch (صياغة نص طلب خطي للمباراة)</option>
                <option value="corporate_cl">💼 Draft Corporate Cover Letter (صياغة رسالة دافع للقطاع الخاص)</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Job Title / Keywords / المسمى الوظيفي والكلمات المفتاحية</label>
              <input type="text" class="form-control" id="ai-input-prompt" placeholder="e.g. Senior Software Engineer, React, Node.js, 5 years experience">
            </div>

            <div class="form-group">
              <label class="form-label">Generated AI Draft / النتيجة المقترحة</label>
              <textarea class="form-control" id="ai-output-result" style="min-height:160px; font-size:0.9rem;" placeholder="Click 'Generate with AI' to generate..."></textarea>
            </div>

            <!-- Optional Gemini API Key Collapsible -->
            <details style="margin-top:0.75rem; font-size:0.8rem; color:var(--text-muted);">
              <summary style="cursor:pointer; font-weight:600;">🔑 Optional: Connect Google Gemini API Key</summary>
              <div style="margin-top:0.5rem;">
                <input type="password" class="form-control" id="ai-gemini-key" placeholder="AIzaSy..." style="font-size:0.8rem;">
                <p style="margin-top:0.25rem;">Leave empty to use built-in free offline AI templates.</p>
              </div>
            </details>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="ai-modal-cancel">Cancel</button>
            <button class="btn btn-primary" id="ai-generate-btn">✨ Generate with AI</button>
            <button class="btn btn-primary" id="ai-apply-btn" style="background:#059669;" disabled>📥 Apply to Form</button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  attachEvents() {
    const modal = document.getElementById('ai-assistant-modal');
    const closeBtn = document.getElementById('ai-modal-close');
    const cancelBtn = document.getElementById('ai-modal-cancel');
    const generateBtn = document.getElementById('ai-generate-btn');
    const applyBtn = document.getElementById('ai-apply-btn');

    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    cancelBtn.addEventListener('click', () => modal.classList.remove('active'));

    generateBtn.addEventListener('click', async () => {
      const task = document.getElementById('ai-task-select').value;
      const promptText = document.getElementById('ai-input-prompt').value.trim();
      const apiKey = document.getElementById('ai-gemini-key').value.trim();
      const lang = store.getState().activeLanguage || 'ar';

      generateBtn.disabled = true;
      generateBtn.textContent = '⏳ Thinking...';

      try {
        let result = '';
        if (apiKey) {
          result = await this.callGeminiAPI(task, promptText, lang, apiKey);
        } else {
          result = this.generateLocalAIResult(task, promptText, lang);
        }

        document.getElementById('ai-output-result').value = result;
        applyBtn.removeAttribute('disabled');
        showToast('AI Draft Generated!', 'success');
      } catch (err) {
        showToast('AI generation failed. Using local engine.', 'warning');
        document.getElementById('ai-output-result').value = this.generateLocalAIResult(task, promptText, lang);
        applyBtn.removeAttribute('disabled');
      } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = '✨ Generate with AI';
      }
    });

    applyBtn.addEventListener('click', () => {
      const task = document.getElementById('ai-task-select').value;
      const text = document.getElementById('ai-output-result').value;

      if (!text) return;

      if (task === 'summary') {
        store.updateState(state => ({
          ...state,
          resume: { ...state.resume, personal: { ...state.resume.personal, summary: text } }
        }));
      } else if (task === 'morocco_cl' || task === 'corporate_cl') {
        store.updateState(state => ({
          ...state,
          activeDocType: 'coverLetter',
          coverLetter: { ...state.coverLetter, body: text }
        }));
      } else if (task === 'bullets') {
        // Apply to first experience item or create new
        store.updateState(state => {
          const exp = [...state.resume.experience];
          if (exp.length > 0) {
            exp[0].description = text;
          } else {
            exp.push({ role: 'Position', company: 'Company', startDate: '', endDate: '', description: text });
          }
          return { ...state, resume: { ...state.resume, experience: exp } };
        });
      }

      showToast('AI text applied to document!', 'success');
      modal.classList.remove('active');
    });
  }

  generateLocalAIResult(task, promptText, lang) {
    const title = promptText || 'Professional';

    if (task === 'summary') {
      if (lang === 'ar') {
        return `${title} شغوف ومبتكر بخبرة عملية متميزة في إدارة المشاريع وتطوير الحلول عالية الأداء. يمتلك مهارات قيادية وتحليلية قوية مع القدرة على تحقيق الأهداف الاستراتيجية وتحسين كفاءة بيئة العمل.`;
      } else if (lang === 'fr') {
        return `${title} dynamique et expérimenté, spécialisé dans le développement de solutions innovantes et la gestion de projets complexes. Rigoureux, autonome et orienté résultats.`;
      } else {
        return `Results-driven ${title} with proven expertise in delivering scalable solutions, optimizing performance, and collaborating effectively across multi-disciplinary teams.`;
      }
    } else if (task === 'bullets') {
      return `• Led cross-functional initiatives resulting in a 35% increase in operational efficiency.\n• Designed and implemented scalable systems handling over 100,000 requests daily.\n• Mentored junior team members and enforced high quality standards and automated testing.`;
    } else if (task === 'morocco_cl') {
      return `سلام تام بوجود مولانا الإمام المؤيد بالله،\n\nوبعد، يشرفني أن أتقدم إلى سيادتكم المحترمة بطلبي هذا قصد المشاركة في مباراة توظيف ${title}، المعلن عنها من طرف مصالحكم الموقرة.\n\nوأحيطكم علماً أنني حاصل على الشهادات العلمية والخبرات الميدانية المطلوبة، وأتطلع بحرص شديد إلى وضع مؤهلاتي في خدمة مؤسستكم المحترمة والمساهمة في تحقيق أهدافها.\n\nتجدون برفقة هذا الطلب كافة الوثائق المكونة لملف الترشيح.\n\nوفي انتظار قبول ترشيحي، تقبلوا فائق عبارات الاحترام والتقدير والسلام.`;
    } else {
      return `Dear Hiring Committee,\n\nI am writing to express my strong interest in the ${title} position at your organization. With a solid track record of technical innovation and leadership, I am confident in my ability to bring immediate value to your team.\n\nI look forward to discussing how my experience aligns with your strategic goals.\n\nSincerely,`;
    }
  }

  async callGeminiAPI(task, promptText, lang, apiKey) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;
    const prompt = `Write a professional ${task} in ${lang} language for role: ${promptText}. Keep tone concise, executive, and ATS optimized.`;
    
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });

    const data = await res.json();
    return data.candidates[0].content.parts[0].text;
  }

  show(defaultTask = 'summary', defaultPrompt = '') {
    const modal = document.getElementById('ai-assistant-modal');
    if (defaultTask) document.getElementById('ai-task-select').value = defaultTask;
    if (defaultPrompt) document.getElementById('ai-input-prompt').value = defaultPrompt;
    modal.classList.add('active');
  }
}

export const aiAssistant = new AIAssistant();
