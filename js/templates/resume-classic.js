/**
 * Classic Formal Resume Template Renderer
 */
import { escapeHTML, formatTextWithNewlines, formatBullets } from '../utils/sanitize.js';

export function renderClassicResume(data) {
  const { personal, experience, education, skills, languages } = data.resume;

  const expHTML = (experience || []).map(item => `
    <div class="classic-item avoid-page-break">
      <div class="classic-item-head">
        <span>${escapeHTML(item.role)}</span>
        <span>${escapeHTML(item.startDate)} – ${item.current ? 'Present' : escapeHTML(item.endDate)}</span>
      </div>
      <div class="classic-item-sub">${escapeHTML(item.company)} | ${escapeHTML(item.location || '')}</div>
      <div style="font-size:0.875rem;">${formatBullets(item.description)}</div>
    </div>
  `).join('');

  const eduHTML = (education || []).map(item => `
    <div class="classic-item avoid-page-break">
      <div class="classic-item-head">
        <span>${escapeHTML(item.degree)}</span>
        <span>${escapeHTML(item.startDate)} – ${escapeHTML(item.endDate)}</span>
      </div>
      <div class="classic-item-sub">${escapeHTML(item.school)}</div>
    </div>
  `).join('');

  return `
    <div class="tpl-cv-classic">
      <header class="header-center">
        <h1>${escapeHTML(personal.fullName || 'Full Name')}</h1>
        <div class="job-subtitle">${escapeHTML(personal.title || 'Professional Title')}</div>
        <div class="contact-row">
          ${personal.location ? `<span>${escapeHTML(personal.location)}</span>` : ''}
          ${personal.phone ? `<span>${escapeHTML(personal.phone)}</span>` : ''}
          ${personal.email ? `<span>${escapeHTML(personal.email)}</span>` : ''}
          ${personal.website ? `<span>${escapeHTML(personal.website)}</span>` : ''}
        </div>
      </header>

      ${personal.summary ? `
        <section class="avoid-page-break">
          <h2 class="classic-section-title">Professional Summary</h2>
          <p style="font-size:0.875rem; text-align:justify; line-height:1.55;">${formatTextWithNewlines(personal.summary)}</p>
        </section>
      ` : ''}

      ${expHTML ? `
        <section>
          <h2 class="classic-section-title">Work Experience</h2>
          ${expHTML}
        </section>
      ` : ''}

      ${eduHTML ? `
        <section>
          <h2 class="classic-section-title">Education</h2>
          ${eduHTML}
        </section>
      ` : ''}

      ${skills ? `
        <section class="avoid-page-break">
          <h2 class="classic-section-title">Skills & Capabilities</h2>
          <p style="font-size:0.875rem;">${skills.map(s => escapeHTML(s.name)).join(' • ')}</p>
        </section>
      ` : ''}
    </div>
  `;
}
