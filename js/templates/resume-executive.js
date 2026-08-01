/**
 * Executive Elegant Resume Template Renderer
 */
import { escapeHTML, formatTextWithNewlines, formatBullets } from '../utils/sanitize.js';

export function renderExecutiveResume(data) {
  const { personal, experience, education, skills, languages } = data.resume;

  const photoHTML = personal.photo
    ? `<img src="${escapeHTML(personal.photo)}" alt="${escapeHTML(personal.fullName)}" class="sidebar-photo">`
    : '';

  const expHTML = (experience || []).map(item => `
    <div class="timeline-item avoid-page-break">
      <div style="display:flex; justify-content:space-between; font-weight:700;">
        <span>${escapeHTML(item.role)}</span>
        <span style="font-size:0.8rem; color:#64748b;">${escapeHTML(item.startDate)} - ${item.current ? 'Present' : escapeHTML(item.endDate)}</span>
      </div>
      <div style="color:var(--doc-accent); font-weight:600; font-size:0.875rem;">${escapeHTML(item.company)}</div>
      <div style="font-size:0.85rem; color:#334155; margin-top:0.35rem;">${formatBullets(item.description)}</div>
    </div>
  `).join('');

  const eduHTML = (education || []).map(item => `
    <div class="timeline-item avoid-page-break">
      <div style="font-weight:700;">${escapeHTML(item.degree)}</div>
      <div style="color:var(--doc-accent); font-size:0.85rem;">${escapeHTML(item.school)} | ${escapeHTML(item.startDate)} - ${escapeHTML(item.endDate)}</div>
    </div>
  `).join('');

  const skillsHTML = (skills || []).map(item => `
    <div style="margin-bottom:0.5rem;" class="avoid-page-break">
      <div style="font-size:0.8rem; font-weight:600;">${escapeHTML(item.name)}</div>
      <div style="background:#334155; height:5px; border-radius:3px; margin-top:2px;">
        <div style="background:var(--doc-accent); height:100%; width:${item.level || 80}%; border-radius:3px;"></div>
      </div>
    </div>
  `).join('');

  return `
    <div class="tpl-cv-executive">
      <aside class="executive-sidebar">
        ${photoHTML}
        <h1 class="sidebar-name">${escapeHTML(personal.fullName || 'Full Name')}</h1>
        <div class="sidebar-title">${escapeHTML(personal.title || 'Executive Title')}</div>

        <div class="sidebar-section-title">Contact</div>
        <div class="contact-list">
          ${personal.email ? `<div>📧 ${escapeHTML(personal.email)}</div>` : ''}
          ${personal.phone ? `<div>📱 ${escapeHTML(personal.phone)}</div>` : ''}
          ${personal.location ? `<div>📍 ${escapeHTML(personal.location)}</div>` : ''}
          ${personal.website ? `<div>🌐 ${escapeHTML(personal.website)}</div>` : ''}
        </div>

        ${skillsHTML ? `
          <div class="sidebar-section-title">Skills</div>
          ${skillsHTML}
        ` : ''}

        ${languages ? `
          <div class="sidebar-section-title">Languages</div>
          <div style="font-size:0.8rem; color:#cbd5e1;">
            ${languages.map(l => `<div><strong>${escapeHTML(l.name)}:</strong> ${escapeHTML(l.level)}</div>`).join('')}
          </div>
        ` : ''}
      </aside>

      <main class="executive-main">
        ${personal.summary ? `
          <section class="avoid-page-break" style="margin-bottom:1.75rem;">
            <h2 class="main-section-title">Executive Summary</h2>
            <p style="font-size:0.9rem; color:#334155; line-height:1.6;">${formatTextWithNewlines(personal.summary)}</p>
          </section>
        ` : ''}

        ${expHTML ? `
          <section style="margin-bottom:1.75rem;">
            <h2 class="main-section-title">Professional Experience</h2>
            ${expHTML}
          </section>
        ` : ''}

        ${eduHTML ? `
          <section>
            <h2 class="main-section-title">Education & Credentials</h2>
            ${eduHTML}
          </section>
        ` : ''}
      </main>
    </div>
  `;
}
