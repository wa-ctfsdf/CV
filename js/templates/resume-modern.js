/**
 * Modern Clean Resume Template Renderer
 */
import { escapeHTML, formatTextWithNewlines, formatBullets } from '../utils/sanitize.js';

export function renderModernResume(data) {
  const { personal, experience, education, skills, languages, projects } = data.resume;

  const photoHTML = personal.photo
    ? `<img src="${escapeHTML(personal.photo)}" alt="${escapeHTML(personal.fullName)}" class="header-photo">`
    : '';

  const expHTML = (experience || []).map(item => `
    <div class="experience-item avoid-page-break">
      <div class="item-header">
        <span class="item-title">${escapeHTML(item.role)}</span>
        <span class="item-date">${escapeHTML(item.startDate)} - ${item.current ? 'Present' : escapeHTML(item.endDate)}</span>
      </div>
      <div class="item-subtitle">${escapeHTML(item.company)} ${item.location ? '| ' + escapeHTML(item.location) : ''}</div>
      <div class="item-desc">${formatBullets(item.description)}</div>
    </div>
  `).join('');

  const eduHTML = (education || []).map(item => `
    <div class="education-item avoid-page-break">
      <div class="item-header">
        <span class="item-title">${escapeHTML(item.degree)}</span>
        <span class="item-date">${escapeHTML(item.startDate)} - ${escapeHTML(item.endDate)}</span>
      </div>
      <div class="item-subtitle">${escapeHTML(item.school)} ${item.location ? '| ' + escapeHTML(item.location) : ''}</div>
      ${item.details ? `<div class="item-desc">${escapeHTML(item.details)}</div>` : ''}
    </div>
  `).join('');

  const skillsHTML = (skills || []).map(item => `
    <span class="skill-badge">${escapeHTML(item.name)}</span>
  `).join('');

  const langHTML = (languages || []).map(item => `
    <div style="font-size:0.85rem; margin-bottom:0.35rem;">
      <strong>${escapeHTML(item.name)}:</strong> <span style="color:#64748b;">${escapeHTML(item.level)}</span>
    </div>
  `).join('');

  const projHTML = (projects || []).map(item => `
    <div class="avoid-page-break" style="margin-bottom:0.85rem;">
      <div style="font-weight:700; font-size:0.9rem;">${escapeHTML(item.name)}</div>
      <div style="font-size:0.85rem; color:#475569;">${formatTextWithNewlines(item.description)}</div>
    </div>
  `).join('');

  return `
    <div class="tpl-cv-modern">
      <header class="resume-header">
        ${photoHTML}
        <div class="header-details">
          <h1>${escapeHTML(personal.fullName || 'Full Name')}</h1>
          <div class="job-title">${escapeHTML(personal.title || 'Professional Title')}</div>
          <div class="header-contact">
            ${personal.email ? `<span class="contact-item">📧 ${escapeHTML(personal.email)}</span>` : ''}
            ${personal.phone ? `<span class="contact-item">📱 ${escapeHTML(personal.phone)}</span>` : ''}
            ${personal.location ? `<span class="contact-item">📍 ${escapeHTML(personal.location)}</span>` : ''}
            ${personal.website ? `<span class="contact-item">🌐 ${escapeHTML(personal.website)}</span>` : ''}
          </div>
        </div>
      </header>

      ${personal.summary ? `
        <div class="avoid-page-break" style="margin-bottom:1.5rem;">
          <h2 class="section-title">Summary</h2>
          <p style="font-size:0.9rem; color:#334155; line-height:1.6;">${formatTextWithNewlines(personal.summary)}</p>
        </div>
      ` : ''}

      <div class="resume-grid">
        <main class="main-column">
          ${expHTML ? `
            <section style="margin-bottom:1.5rem;">
              <h2 class="section-title">Experience</h2>
              ${expHTML}
            </section>
          ` : ''}

          ${eduHTML ? `
            <section style="margin-bottom:1.5rem;">
              <h2 class="section-title">Education</h2>
              ${eduHTML}
            </section>
          ` : ''}
        </main>

        <aside class="sidebar-column">
          ${skillsHTML ? `
            <section class="avoid-page-break" style="margin-bottom:1.5rem;">
              <h2 class="section-title">Skills</h2>
              <div class="skills-list">${skillsHTML}</div>
            </section>
          ` : ''}

          ${langHTML ? `
            <section class="avoid-page-break" style="margin-bottom:1.5rem;">
              <h2 class="section-title">Languages</h2>
              <div class="languages-list">${langHTML}</div>
            </section>
          ` : ''}

          ${projHTML ? `
            <section class="avoid-page-break" style="margin-bottom:1.5rem;">
              <h2 class="section-title">Projects</h2>
              ${projHTML}
            </section>
          ` : ''}
        </aside>
      </div>
    </div>
  `;
}
