/**
 * Wadifa Builder - Template Registry
 * Maps template IDs to rendering functions, CSS files, and thumbnails.
 */
import { renderChronResume } from './resume-chronological.js';
import { renderFunctionalResume } from './resume-functional.js';
import { renderHybridResume } from './resume-hybrid.js';
import { renderExecutiveResume } from './resume-executive.js';
import { renderStandardCL } from './cl-standard.js';
import { renderMoroccoCL } from './cl-morocco.js';
import { renderMotivationalCL } from './cl-motivational.js';
import { renderPitchCL } from './cl-pitch.js';

export const TEMPLATE_REGISTRY = {
  // RESUME TEMPLATES
  'tpl-resume-chron': {
    name: 'Chronological Resume',
    type: 'resume',
    render: renderChronResume,
    cssFile: 'css/templates/cv-chronological.css',
    thumbnail: 'assets/thumb-resume-chron.png'
  },
  'tpl-resume-func': {
    name: 'Functional Resume',
    type: 'resume',
    render: renderFunctionalResume,
    cssFile: 'css/templates/cv-functional.css',
    thumbnail: 'assets/thumb-resume-func.png'
  },
  'tpl-resume-hybrid': {
    name: 'Hybrid Resume',
    type: 'resume',
    render: renderHybridResume,
    cssFile: 'css/templates/cv-hybrid.css',
    thumbnail: 'assets/thumb-resume-hybrid.png'
  },
  'tpl-resume-executive': {
    name: 'Executive Resume',
    type: 'resume',
    render: renderExecutiveResume,
    cssFile: 'css/templates/cv-executive.css',
    thumbnail: 'assets/thumb-resume-executive.png'
  },
  // COVER LETTER TEMPLATES
  'tpl-cl-standard': {
    name: 'Standard Cover Letter',
    type: 'coverLetter',
    render: renderStandardCL,
    cssFile: 'css/templates/cl-standard.css',
    thumbnail: 'assets/thumb-cl-standard.png'
  },
  'tpl-cl-morocco': {
    name: 'Moroccan Public‑Sector CL',
    type: 'coverLetter',
    render: renderMoroccoCL,
    cssFile: 'css/templates/cl-morocco.css',
    thumbnail: 'assets/thumb-cl-morocco.png'
  },
  'tpl-cl-motivational': {
    name: 'Motivational Letter',
    type: 'coverLetter',
    render: renderMotivationalCL,
    cssFile: 'css/templates/cl-motivational.css',
    thumbnail: 'assets/thumb-cl-motivational.png'
  },
  'tpl-cl-pitch': {
    name: 'Competition Pitch Letter',
    type: 'coverLetter',
    render: renderPitchCL,
    cssFile: 'css/templates/cl-pitch.css',
    thumbnail: 'assets/thumb-cl-pitch.png'
  }
};
