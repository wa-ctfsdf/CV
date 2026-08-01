/**
 * Wadifa Builder - Template Registry & Compiler
 */
import { renderModernResume } from './resume-modern.js';
import { renderExecutiveResume } from './resume-executive.js';
import { renderMinimalResume } from './resume-minimal.js';
import { renderClassicResume } from './resume-classic.js';
import { renderStandardCL } from './cl-standard.js';
import { renderMoroccoCL } from './cl-morocco.js';
import { renderExecutiveCL } from './cl-executive.js';

const RESUME_TEMPLATES = {
  modern: renderModernResume,
  executive: renderExecutiveResume,
  minimal: renderMinimalResume,
  classic: renderClassicResume
};

const COVER_LETTER_TEMPLATES = {
  standard: renderStandardCL,
  morocco: renderMoroccoCL,
  executive: renderExecutiveCL
};

/**
 * Compiles and returns HTML string for current state document type and template.
 * @param {Object} state 
 * @returns {string}
 */
export function compileTemplate(state) {
  const isResume = state.activeDocType === 'resume';

  if (isResume) {
    const renderer = RESUME_TEMPLATES[state.resumeTemplate] || renderModernResume;
    return renderer(state);
  } else {
    const templateKey = state.coverLetter.type || state.coverLetterTemplate || 'standard';
    const renderer = COVER_LETTER_TEMPLATES[templateKey] || renderStandardCL;
    return renderer(state);
  }
}
