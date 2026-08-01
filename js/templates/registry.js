/**
 * Wadifa Builder - Template Registry
 * Central mapping of template IDs to renderer modules, stylesheets, and meta details.
 */
import { renderChronResume }     from './resume-chronological.js';
import { renderModernResume }    from './resume-modern.js';
import { renderExecutiveResume } from './resume-executive.js';
import { renderMinimalResume }   from './resume-minimal.js';
import { renderClassicResume }   from './resume-classic.js';
import { renderStandardCL }      from './cl-standard.js';
import { renderMoroccoCL }       from './cl-morocco.js';
import { renderExecutiveCL }     from './cl-executive.js';

export const TEMPLATE_REGISTRY = {
  // ── RESUME TEMPLATES ────────────────────────────────────────────────────────
  'tpl-resume-chron': {
    id: 'tpl-resume-chron',
    name: 'Chronological ATS',
    nameAr: 'السيرة الكرونولوجية (ATS)',
    type: 'resume',
    render: renderChronResume,
    cssFile: 'css/templates/cv-chronological.css',
    badge: 'Popular',
    color: '#2563eb'
  },
  'tpl-resume-modern': {
    id: 'tpl-resume-modern',
    name: 'Modern Creative',
    nameAr: 'السيرة الحديثة المبتكرة',
    type: 'resume',
    render: renderModernResume,
    cssFile: 'css/templates/cv-modern.css',
    badge: 'Pro',
    color: '#0d9488'
  },
  'tpl-resume-executive': {
    id: 'tpl-resume-executive',
    name: 'Executive Leadership',
    nameAr: 'سيرة القياديين والتنفيذيين',
    type: 'resume',
    render: renderExecutiveResume,
    cssFile: 'css/templates/cv-executive.css',
    badge: 'Elite',
    color: '#4f46e5'
  },
  'tpl-resume-minimal': {
    id: 'tpl-resume-minimal',
    name: 'Minimal Tech',
    nameAr: 'السيرة المبسطة (Minimal)',
    type: 'resume',
    render: renderMinimalResume,
    cssFile: 'css/templates/cv-minimal.css',
    badge: 'Clean',
    color: '#0f172a'
  },
  'tpl-resume-classic': {
    id: 'tpl-resume-classic',
    name: 'Classic Corporate',
    nameAr: 'السيرة الكلاسيكية الرسمية',
    type: 'resume',
    render: renderClassicResume,
    cssFile: 'css/templates/cv-classic.css',
    badge: 'Formal',
    color: '#334155'
  },

  // ── COVER LETTER TEMPLATES ──────────────────────────────────────────────────
  'tpl-cl-standard': {
    id: 'tpl-cl-standard',
    name: 'Standard Cover Letter',
    nameAr: 'رسالة الدافع المعيارية',
    type: 'coverLetter',
    render: renderStandardCL,
    cssFile: 'css/templates/cl-standard.css',
    badge: 'Universal',
    color: '#2563eb'
  },
  'tpl-cl-morocco': {
    id: 'tpl-cl-morocco',
    name: 'Moroccan Public-Sector Letter',
    nameAr: 'طلب خطي مباراة (المغرب)',
    type: 'coverLetter',
    render: renderMoroccoCL,
    cssFile: 'css/templates/cl-morocco.css',
    badge: 'Official 🇲🇦',
    color: '#c53030'
  },
  'tpl-cl-executive': {
    id: 'tpl-cl-executive',
    name: 'Executive Pitch Letter',
    nameAr: 'رسالة التقديم التنفيذية',
    type: 'coverLetter',
    render: renderExecutiveCL,
    cssFile: 'css/templates/cl-executive.css',
    badge: 'Premium',
    color: '#4f46e5'
  }
};
