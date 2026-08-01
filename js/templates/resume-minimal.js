/**
 * Minimalist Tech Resume Template Renderer
 */
import { escapeHTML, formatTextWithNewlines, formatBullets } from '../utils/sanitize.js';

export function renderMinimalResume(data) {
  const { personal, experience, education, skills, projects } = data.resume;

  const expHTML = (experience || []).map(item => `
    <div class="entry avoid-page-break">
      <div class="entry-header">
        <div>
          <span class="entry-role">${escapeHTML(item.role)}</span> — 
          <span class="entry-company">${escapeHTML(item.company)}</span>
        </div>
        <span class="entry-date">${escapeHTML(item.startDate)} - ${item.current ? 'Present' : escapeHTML(item.endDate)}</span>
      </div>
      <div class="entry-desc">${formatBullets(item.description)}</div>
    </div>
  `).join('');

  const eduHTML = (education || []).map(item => `
    <div class="entry avoid-page-break">
      <div class="entry-header">
        <div>
          <span class="entry-role">${escapeHTML(item.degree)}</span> — 
          <span class="entry-company">${escapeHTML(item.school)}</span>
        </div>
        <span class="entry-date">${escapeHTML(item.startDate)} - ${escapeHTML(item.endDate)}</span>
      </div>
    </div>
  `).join('');

  const skillsTags = (skills || []).map(s => `<span class="tech-tag">${escapeHTML(s.name)}</span>`).join('');

  return `
    <div class="tpl-cv-minimal">
      <header class="header">
        <h1>${escapeHTML(personal.fullName || 'Full Name')}</h1>
        <div class="job-title">${escapeHTML(personal.title || 'Tech Lead')}</div>
        <div class="contact-bar">
          ${personal.email ? `<span>${escapeHTML(personal.email)}</span>` : ''}
          ${personal.phone ? `<span>${escapeHTML(personal.phone)}</span>` : ''}
          ${personal.location ? `<span>${escapeHTML(personal.location)}</span>` : ''}
          ${personal.website ? `<span>${escapeHTML(personal.website)}</span>` : ''}
        </div>
      </header>

      ${personal.summary ? `
        <section class="avoid-page-break">
          <div class="section-heading">About</div>
          <p style="font-size:0.875rem; color:#3f3f46; line-height:1.5;">${formatTextWithNewlines(personal.summary)}</p>
        </section>
      ` : ''}

      ${expHTML ? `
        <section>
          <div class="section-heading">Experience</div>
          ${expHTML}
        </section>
      ` : ''}

      ${eduHTML ? `
        <section>
          <div class="section-heading">Education</div>
          ${eduHTML}
        </section>
      ` : ''}

      ${skillsTags ? `
        <section class="avoid-page-break">
          <div class="section-heading">Technologies & Tools</div>
          <div class="tech-stack">${skillsTags}</div>
        </section>
      ` : ''}
    </div>
  `;
}
