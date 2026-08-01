/**
 * Wadifa Builder - Form Builder & Editor Engine
 * Renders sidebar accordions, handles dynamic array items, photo cropper triggers, and ✨ AI Assistant buttons.
 */

import { store } from '../state.js';
import { photoCropper } from './photo-cropper.js';
import { aiAssistant } from './ai-assistant.js';
import { templateGallery } from './template-gallery.js';
import { debounce } from '../utils/dom.js';

export class FormBuilder {
  constructor() {
    this.container = document.getElementById('builder-form-container');
    this.debouncedStoreUpdate = debounce((updater) => store.updateState(updater, false), 150);
    this.init();
  }

  init() {
    store.subscribe((state) => this.render(state));
    this.render(store.getState());
  }

  render(state) {
    if (!this.container) return;
    
    // Prevent replacing DOM if input focus is active to preserve cursor
    if (document.activeElement && this.container.contains(document.activeElement)) {
      return; 
    }

    const isResume = state.activeDocType === 'resume';

    if (isResume) {
      this.container.innerHTML = `<div id="template-gallery-mount"></div>` + this.renderResumeForm(state);
    } else {
      this.container.innerHTML = `<div id="template-gallery-mount"></div>` + this.renderCoverLetterForm(state);
    }

    const galleryMount = this.container.querySelector('#template-gallery-mount');
    if (galleryMount) {
      templateGallery.mount(galleryMount);
    }

    this.attachFormEvents();
  }

  renderResumeForm(state) {
    const { personal, experience, education } = state.resume;

    return `
      <!-- Appearance & Customization Card -->
      <div class="section-card">
        <div class="section-card-header">
          <div class="section-card-title">🎨 <span data-i18n="sections.appearance">Appearance & Style</span></div>
          <span class="chevron-icon">▼</span>
        </div>
        <div class="section-card-body">
          <div class="form-group">
            <label class="form-label" data-i18n="labels.accentColor">Accent Color</label>
            <div class="color-picker-group">
              ${['#2563eb', '#4f46e5', '#059669', '#d97706', '#dc2626', '#0f172a', '#7c3aed'].map(c => `
                <div class="color-swatch ${state.accentColor === c ? 'active' : ''}" style="background:${c};" data-color="${c}"></div>
              `).join('')}
              <input type="color" id="custom-accent-picker" class="custom-color-input" value="${state.accentColor}">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" data-i18n="labels.template">Resume Template</label>
              <select class="form-control" id="select-resume-template">
                <option value="modern" ${state.resumeTemplate === 'modern' ? 'selected' : ''}>Modern Clean</option>
                <option value="executive" ${state.resumeTemplate === 'executive' ? 'selected' : ''}>Executive Sidebar</option>
                <option value="minimal" ${state.resumeTemplate === 'minimal' ? 'selected' : ''}>Minimal Tech</option>
                <option value="classic" ${state.resumeTemplate === 'classic' ? 'selected' : ''}>Classic Formal</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" data-i18n="labels.fontSize">Font Size</label>
              <select class="form-control" id="select-font-size">
                <option value="compact" ${state.fontSize === 'compact' ? 'selected' : ''}>Compact</option>
                <option value="normal" ${state.fontSize === 'normal' ? 'selected' : ''}>Normal</option>
                <option value="large" ${state.fontSize === 'large' ? 'selected' : ''}>Large</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- Personal Info Card -->
      <div class="section-card">
        <div class="section-card-header">
          <div class="section-card-title">👤 <span data-i18n="sections.personal">Personal Information</span></div>
          <span class="chevron-icon">▼</span>
        </div>
        <div class="section-card-body">
          <div style="display:flex; align-items:center; gap:1rem; margin-bottom:1rem;">
            ${personal.photo 
              ? `<img src="${personal.photo}" class="photo-preview-thumb">` 
              : `<div class="photo-preview-thumb" style="background:var(--bg-secondary); display:flex; align-items:center; justify-content:center; color:var(--text-muted);">No Pic</div>`}
            <div>
              <button class="btn btn-secondary btn-sm" id="trigger-photo-cropper">📸 AI Studio & Crop</button>
              ${personal.photo ? `<button class="btn btn-ghost btn-sm" id="trigger-remove-photo" style="color:#ef4444;">Remove</button>` : ''}
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" data-i18n="labels.fullName">Full Name</label>
              <input type="text" class="form-control" data-path="resume.personal.fullName" value="${personal.fullName || ''}">
            </div>
            <div class="form-group">
              <label class="form-label" data-i18n="labels.jobTitle">Professional Title</label>
              <input type="text" class="form-control" id="input-personal-title" data-path="resume.personal.title" value="${personal.title || ''}">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" data-i18n="labels.email">Email</label>
              <input type="email" class="form-control" data-path="resume.personal.email" value="${personal.email || ''}">
            </div>
            <div class="form-group">
              <label class="form-label" data-i18n="labels.phone">Phone</label>
              <input type="tel" class="form-control" data-path="resume.personal.phone" value="${personal.phone || ''}">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" data-i18n="labels.location">Location</label>
              <input type="text" class="form-control" data-path="resume.personal.location" value="${personal.location || ''}">
            </div>
            <div class="form-group">
              <label class="form-label" data-i18n="labels.website">Website / LinkedIn</label>
              <input type="text" class="form-control" data-path="resume.personal.website" value="${personal.website || ''}">
            </div>
          </div>

          <div class="form-group">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
              <label class="form-label" style="margin:0;" data-i18n="labels.summary">Professional Summary</label>
              <button class="btn btn-ghost btn-sm trigger-ai-assistant" data-ai-task="summary" style="color:var(--accent-color); font-weight:700;">✨ Write with AI</button>
            </div>
            <textarea class="form-control" data-path="resume.personal.summary">${personal.summary || ''}</textarea>
          </div>
        </div>
      </div>

      <!-- Experience Section -->
      <div class="section-card">
        <div class="section-card-header">
          <div class="section-card-title">💼 <span data-i18n="sections.experience">Work Experience</span></div>
          <span class="chevron-icon">▼</span>
        </div>
        <div class="section-card-body">
          <div id="experience-list-container">
            ${(experience || []).map((item, idx) => `
              <div class="dynamic-item-card" data-index="${idx}">
                <div class="dynamic-item-header">
                  <strong>#${idx + 1} ${item.role || 'New Position'}</strong>
                  <button class="btn btn-ghost btn-sm remove-item-btn" data-type="experience" data-index="${idx}">🗑️</button>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Role</label>
                    <input type="text" class="form-control item-input" data-array="experience" data-index="${idx}" data-field="role" value="${item.role || ''}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Company</label>
                    <input type="text" class="form-control item-input" data-array="experience" data-index="${idx}" data-field="company" value="${item.company || ''}">
                  </div>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Start Date</label>
                    <input type="text" class="form-control item-input" data-array="experience" data-index="${idx}" data-field="startDate" value="${item.startDate || ''}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">End Date</label>
                    <input type="text" class="form-control item-input" data-array="experience" data-index="${idx}" data-field="endDate" value="${item.endDate || ''}">
                  </div>
                </div>
                <div class="form-group">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
                    <label class="form-label" style="margin:0;">Description (Bullets)</label>
                    <button class="btn btn-ghost btn-sm trigger-ai-assistant" data-ai-task="bullets" style="color:var(--accent-color); font-weight:700;">✨ AI Enhance Bullets</button>
                  </div>
                  <textarea class="form-control item-input" data-array="experience" data-index="${idx}" data-field="description">${item.description || ''}</textarea>
                </div>
              </div>
            `).join('')}
          </div>
          <button class="btn btn-secondary btn-sm" id="add-experience-btn" data-i18n="buttons.addExperience">+ Add Experience</button>
        </div>
      </div>

      <!-- Education Section -->
      <div class="section-card">
        <div class="section-card-header">
          <div class="section-card-title">🎓 <span data-i18n="sections.education">Education</span></div>
          <span class="chevron-icon">▼</span>
        </div>
        <div class="section-card-body">
          <div id="education-list-container">
            ${(education || []).map((item, idx) => `
              <div class="dynamic-item-card" data-index="${idx}">
                <div class="dynamic-item-header">
                  <strong>#${idx + 1} ${item.degree || 'Degree'}</strong>
                  <button class="btn btn-ghost btn-sm remove-item-btn" data-type="education" data-index="${idx}">🗑️</button>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Degree</label>
                    <input type="text" class="form-control item-input" data-array="education" data-index="${idx}" data-field="degree" value="${item.degree || ''}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">School / University</label>
                    <input type="text" class="form-control item-input" data-array="education" data-index="${idx}" data-field="school" value="${item.school || ''}">
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
          <button class="btn btn-secondary btn-sm" id="add-education-btn" data-i18n="buttons.addEducation">+ Add Education</button>
        </div>
      </div>
    `;
  }

  renderCoverLetterForm(state) {
    const cl = state.coverLetter;

    return `
      <!-- Cover Letter Type -->
      <div class="section-card">
        <div class="section-card-header">
          <div class="section-card-title">📝 <span data-i18n="sections.coverLetterType">Cover Letter Format</span></div>
          <span class="chevron-icon">▼</span>
        </div>
        <div class="section-card-body">
          <div class="form-group">
            <label class="form-label" data-i18n="sections.coverLetterType">Select Format</label>
            <select class="form-control" id="select-cl-type">
              <option value="standard" ${cl.type === 'standard' ? 'selected' : ''}>Standard Cover Letter</option>
              <option value="morocco" ${cl.type === 'morocco' ? 'selected' : ''}>🇲🇦 Moroccan Public Sector Competition (طلب خطي)</option>
              <option value="executive" ${cl.type === 'executive' ? 'selected' : ''}>Private Sector Executive</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Applicant / Sender Info -->
      <div class="section-card">
        <div class="section-card-header">
          <div class="section-card-title">👤 Sender Info</div>
          <span class="chevron-icon">▼</span>
        </div>
        <div class="section-card-body">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" data-i18n="labels.fullName">Full Name</label>
              <input type="text" class="form-control" data-path="coverLetter.senderName" value="${cl.senderName || ''}">
            </div>
            ${cl.type === 'morocco' ? `
              <div class="form-group">
                <label class="form-label" data-i18n="labels.cin">CIN (رقم بطاقة التعريف)</label>
                <input type="text" class="form-control" data-path="coverLetter.cin" value="${cl.cin || ''}">
              </div>
            ` : `
              <div class="form-group">
                <label class="form-label" data-i18n="labels.jobTitle">Title</label>
                <input type="text" class="form-control" data-path="coverLetter.senderTitle" value="${cl.senderTitle || ''}">
              </div>
            `}
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" data-i18n="labels.email">Email</label>
              <input type="email" class="form-control" data-path="coverLetter.senderEmail" value="${cl.senderEmail || ''}">
            </div>
            <div class="form-group">
              <label class="form-label" data-i18n="labels.phone">Phone</label>
              <input type="tel" class="form-control" data-path="coverLetter.senderPhone" value="${cl.senderPhone || ''}">
            </div>
          </div>
        </div>
      </div>

      <!-- Recipient & Letter Content -->
      <div class="section-card">
        <div class="section-card-header">
          <div class="section-card-title">📌 Letter Content</div>
          <span class="chevron-icon">▼</span>
        </div>
        <div class="section-card-body">
          <div class="form-group">
            <label class="form-label" data-i18n="labels.recipientTitle">Recipient Title / Org</label>
            <input type="text" class="form-control" data-path="coverLetter.recipientTitle" value="${cl.recipientTitle || ''}">
          </div>

          <div class="form-group">
            <label class="form-label" data-i18n="labels.subject">Subject Line</label>
            <input type="text" class="form-control" data-path="coverLetter.subject" value="${cl.subject || ''}">
          </div>

          <div class="form-group">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
              <label class="form-label" style="margin:0;">Letter Body</label>
              <button class="btn btn-ghost btn-sm trigger-ai-assistant" data-ai-task="${cl.type === 'morocco' ? 'morocco_cl' : 'corporate_cl'}" style="color:var(--accent-color); font-weight:700;">✨ Draft with AI</button>
            </div>
            <textarea class="form-control" style="min-height:180px;" data-path="coverLetter.body">${cl.body || ''}</textarea>
          </div>
        </div>
      </div>
    `;
  }

  attachFormEvents() {
    // Accordion Toggles
    const headers = this.container.querySelectorAll('.section-card-header');
    headers.forEach(h => {
      h.addEventListener('click', () => {
        h.parentElement.classList.toggle('collapsed');
      });
    });

    // Swatches & Color Input
    const swatches = this.container.querySelectorAll('.color-swatch');
    swatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        const color = swatch.getAttribute('data-color');
        store.updateState({ accentColor: color });
      });
    });

    const colorPicker = this.container.querySelector('#custom-accent-picker');
    if (colorPicker) {
      colorPicker.addEventListener('change', (e) => {
        store.updateState({ accentColor: e.target.value });
      });
    }

    // Template Selectors
    const tplSelect = this.container.querySelector('#select-resume-template');
    if (tplSelect) {
      tplSelect.addEventListener('change', (e) => {
        store.updateState({ resumeTemplate: e.target.value });
      });
    }

    const fontSelect = this.container.querySelector('#select-font-size');
    if (fontSelect) {
      fontSelect.addEventListener('change', (e) => {
        store.updateState({ fontSize: e.target.value });
      });
    }

    const clTypeSelect = this.container.querySelector('#select-cl-type');
    if (clTypeSelect) {
      clTypeSelect.addEventListener('change', (e) => {
        const type = e.target.value;
        store.updateState(state => ({
          ...state,
          coverLetterTemplate: type,
          coverLetter: { ...state.coverLetter, type }
        }));
      });
    }

    // Direct Object Input Paths
    const inputs = this.container.querySelectorAll('[data-path]');
    inputs.forEach(input => {
      input.addEventListener('input', (e) => {
        const path = e.target.getAttribute('data-path').split('.');
        const val = e.target.value;

        this.debouncedStoreUpdate(state => {
          const newState = JSON.parse(JSON.stringify(state));
          let current = newState;
          for (let i = 0; i < path.length - 1; i++) {
            current = current[path[i]];
          }
          current[path[path.length - 1]] = val;
          return newState;
        });
      });
    });

    // Dynamic Array Inputs
    const itemInputs = this.container.querySelectorAll('.item-input');
    itemInputs.forEach(input => {
      input.addEventListener('input', (e) => {
        const arrayName = e.target.getAttribute('data-array');
        const idx = parseInt(e.target.getAttribute('data-index'), 10);
        const field = e.target.getAttribute('data-field');
        const val = e.target.value;

        this.debouncedStoreUpdate(state => {
          const newState = JSON.parse(JSON.stringify(state));
          newState.resume[arrayName][idx][field] = val;
          return newState;
        });
      });
    });

    // ✨ AI Assistant Triggers
    const aiBtns = this.container.querySelectorAll('.trigger-ai-assistant');
    aiBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const task = btn.getAttribute('data-ai-task') || 'summary';
        const titleInput = this.container.querySelector('#input-personal-title');
        const title = titleInput ? titleInput.value : '';
        aiAssistant.show(task, title);
      });
    });

    // Photo Cropper Trigger
    const cropBtn = this.container.querySelector('#trigger-photo-cropper');
    if (cropBtn) {
      cropBtn.addEventListener('click', (e) => {
        e.preventDefault();
        photoCropper.show();
      });
    }

    const removePhotoBtn = this.container.querySelector('#trigger-remove-photo');
    if (removePhotoBtn) {
      removePhotoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        store.updateState(state => ({
          ...state,
          resume: { ...state.resume, personal: { ...state.resume.personal, photo: '' } }
        }));
      });
    }

    // Add Array Item Buttons
    this.container.querySelector('#add-experience-btn')?.addEventListener('click', () => {
      store.updateState(state => ({
        ...state,
        resume: {
          ...state.resume,
          experience: [...state.resume.experience, { role: '', company: '', startDate: '', endDate: '', description: '' }]
        }
      }));
    });

    this.container.querySelector('#add-education-btn')?.addEventListener('click', () => {
      store.updateState(state => ({
        ...state,
        resume: {
          ...state.resume,
          education: [...state.resume.education, { degree: '', school: '', startDate: '', endDate: '' }]
        }
      }));
    });

    // Remove Item Buttons
    const removeBtns = this.container.querySelectorAll('.remove-item-btn');
    removeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-type');
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        store.updateState(state => ({
          ...state,
          resume: {
            ...state.resume,
            [type]: state.resume[type].filter((_, i) => i !== idx)
          }
        }));
      });
    });
  }
}

export const formBuilder = new FormBuilder();
