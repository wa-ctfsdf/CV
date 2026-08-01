/**
 * Wadifa Builder - Template Registry & Compiler
 */
import { TEMPLATE_REGISTRY } from './registry.js';

/**
 * Compiles and returns HTML string for current state document type and selected template.
 * @param {Object} state
 * @returns {string}
 */
export function compileTemplate(state) {
  let tmplId = state.activeTemplateId;

  // Fallback map for legacy state or missing activeTemplateId
  if (!tmplId || !TEMPLATE_REGISTRY[tmplId]) {
    if (state.activeDocType === 'coverLetter') {
      const type = state.coverLetter?.type || 'standard';
      if (type === 'morocco') tmplId = 'tpl-cl-morocco';
      else if (type === 'executive') tmplId = 'tpl-cl-executive';
      else tmplId = 'tpl-cl-standard';
    } else {
      const type = state.resumeTemplate || 'modern';
      if (type === 'executive') tmplId = 'tpl-resume-executive';
      else if (type === 'minimal') tmplId = 'tpl-resume-minimal';
      else if (type === 'classic') tmplId = 'tpl-resume-classic';
      else if (type === 'chronological') tmplId = 'tpl-resume-chron';
      else tmplId = 'tpl-resume-modern';
    }
  }

  const entry = TEMPLATE_REGISTRY[tmplId] || TEMPLATE_REGISTRY['tpl-resume-chron'];
  return entry.render(state);
}
