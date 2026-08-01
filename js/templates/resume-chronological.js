/**
 * Wadifa Builder - Chronological Resume Renderer
 */
import { escapeHTML, formatTextWithNewlines, formatBullets } from '../utils/sanitize.js';

export function renderChronResume(data) {
  const { personal, experience, education, skills, languages, projects } = data.resume;

  const photoHTML = personal.photo
    ? `<img src="${escapeHTML(personal.photo)}" alt="${escapeHTML(personal.fullName)}" class="header-photo" />`
    : '';

  const expHTML = (experience || []).map(item => `
    <div class="experience-item avoid-page-break">
      <div class="item-header">
        <span class="item-title">${escapeHTML(item.role)}</span>
        <span class="item-date">${escapeHTML(item.startDate)} - ${item.current ? 'Present' : escapeHTML(item.endDate)}</span>
      </div>
      <div class="item-subtitle">${escapeHTML(item.company)}${item.location ? ' | ' + escapeHTML(item.location) : ''}</div>
      <div class="item-desc">${formatBullets(item.description)}</div>
    </div>
  `).join('');

  const eduHTML = (education || []).map(item => `
    <div class="education-item avoid-page-break">
      <div class="item-header">
        <span class="item-title">${escapeHTML(item.degree)}</span>
        <span class="item-date">${escapeHTML(item.startDate)} - ${escapeHTML(item.endDate)}</span>
      </div>
      <div class="item-subtitle">${escapeHTML(item.school)}${item.location ? ' | ' + escapeHTML(item.location) : ''}</div>
      ${item.details ? `<div class="item-desc">${escapeHTML(item.details)}</div>` : ''}
    </div>
  `).join('');

  const skillsHTML = (skills || []).map(s => `<span class="skill-badge">${escapeHTML(s.name)}</span>`).join('');
  const langHTML = (languages || []).map(l => `<div class="language-item"><strong>${escapeHTML(l.name)}:</strong> <span>${escapeHTML(l.level)}</span></div>`).join('');
  const projHTML = (projects || []).map(p => `
    <div class="project-item avoid-page-break">
      <div class="project-name">${escapeHTML(p.name)}</div>
      <div class="project-desc">${formatTextWithNewlines(p.description)}</div>
    </div>
  `).join('');

  return `
    <div class="tpl-resume-chron">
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
      ${personal.summary ? `<section class="summary-section avoid-page-break"><h2 class="section-title">Summary</h2><p>${formatTextWithNewlines(personal.summary)}</p></section>` : ''}
      <section class="experience-section"><h2 class="section-title">Experience</h2>${expHTML}</section>
      <section class="education-section"><h2 class="section-title">Education</h2>${eduHTML}</section>
      <aside class="sidebar-column">
        ${skillsHTML ? `<section class="skills-section"><h2 class="section-title">Skills</h2><div class="skills-list">${skillsHTML}</div></section>` : ''}
        ${langHTML ? `<section class="languages-section"><h2 class="section-title">Languages</h2><div class="languages-list">${langHTML}</div></section>` : ''}
        ${projHTML ? `<section class="projects-section"><h2 class="section-title">Projects</h2>${projHTML}</section>` : ''}
      </aside>
    </div>
  `;
}
