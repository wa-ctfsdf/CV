/**
 * Wadifa Builder - Form Builder & Editor Engine
 * Renders sidebar accordions, handles dynamic array item insertion/deletion, photo cropper triggers.
 */

import { store } from '../state.js';
import { photoCropper } from './photo-cropper.js';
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
    
    // Prevent replacing DOM if input focus is active to avoid losing cursor position
    if (document.activeElement && this.container.contains(document.activeElement)) {
      return; 
    }

    const isResume = state.activeDocType === 'resume';

    if (isResume) {
      this.container.innerHTML = this.renderResumeForm(state);
    } else {
      this.container.innerHTML = this.renderCoverLetterForm(state);
    }

    this.attachFormEvents();
  }

  renderResumeForm(state) {
    const { personal, experience, education, skills, languages, projects } = state.resume;

    return `
      <!-- Appearance & Style Customization Card -->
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
              : `<div class="photo-preview-thumb" style="background:#e2e8f0; display:flex; align-items:center; justify-content:center; color:#94a3b8;">No Pic</div>`}
            <div>
              <button class="btn btn-secondary btn-sm" id="trigger-photo-cropper" data-i18n="buttons.cropPhoto">📷 Change Photo</button>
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
              <input type="text" class="form-control" data-path="resume.personal.title" value="${personal.title || ''}">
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
            <label class="form-label" data-i18n="labels.summary">Professional Summary</label>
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
                  <label class="form-label">Description (Bullet points)</label>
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
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Start Year</label>
                    <input type="text" class="form-control item-input" data-array="education" data-index="${idx}" data-field="startDate" value="${item.startDate || ''}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Graduation Year</label>
                    <input type="text" class="form-control item-input" data-array="education" data-index="${idx}" data-field="endDate" value="${item.endDate || ''}">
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
      <!-- Cover Letter Format & Type Selection -->
      <div class="section-card">
        <div class="section-card-header">
          <div class="section-card-title">📝 <span data-i18n="sections.coverLetterType">Cover Letter Format</span></div>
          <span class="chevron-icon">▼</span>
        </div>
        <div class="section-card-body">
          <div class="form-group">
            <label class="form-label" data-i18n="sections.coverLetterType">Select Format</label>
            <select class="form-control" id="select-cl-type">
              <option value="standard" ${cl.type === 'standard' ? 'selected' : ''} data-i18n="types.standardCL">Standard Cover Letter</option>
              <option value="morocco" ${cl.type === 'morocco' ? 'selected' : ''} data-i18n="types.moroccoCL">🇲🇦 Moroccan Public Sector Competition (طلب خطي)</option>
              <option value="executive" ${cl.type === 'executive' ? 'selected' : ''} data-i18n="types.executiveCL">Private Sector Executive</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Applicant / Sender Info -->
      <div class="section-card">
        <div class="section-card-header">
          <div class="section-card-title">👤 <span data-i18n="sections.personal">Sender Info</span></div>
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

      <!-- Recipient & Letter Details -->
      <div class="section-card">
        <div class="section-card-header">
          <div class="section-card-title">📌 Recipient & Subject</div>
          <span class="chevron-icon">▼</span>
        </div>
        <div class="section-card-body">
          <div class="form-group">
            <label class="form-label" data-i18n="labels.recipientTitle">Recipient Title / Org</label>
            <input type="text" class="form-control" data-path="coverLetter.recipientTitle" value="${cl.recipientTitle || ''}">
          </div>

          ${cl.type === 'morocco' ? `
            <div class="form-group">
              <label class="form-label" data-i18n="labels.locationDate">Location & Date (الرباط في: ...)</label>
              <input type="text" class="form-control" data-path="coverLetter.locationDate" value="${cl.locationDate || ''}">
            </div>
            <div class="form-group">
              <label class="form-label" data-i18n="labels.reference">Reference (المرجع)</label>
              <input type="text" class="form-control" data-path="coverLetter.reference" value="${cl.reference || ''}">
            </div>
          ` : ''}

          <div class="form-group">
            <label class="form-label" data-i18n="labels.subject">Subject Line</label>
            <input type="text" class="form-control" data-path="coverLetter.subject" value="${cl.subject || ''}">
          </div>

          <div class="form-group">
            <label class="form-label">Letter Body</label>
            <textarea class="form-control" style="min-height:180px;" data-path="coverLetter.body">${cl.body || ''}</textarea>
          </div>

          ${cl.type === 'morocco' ? `
            <div class="form-group">
              <label class="form-label" data-i18n="labels.attachments">Attachments (الوثائق المرفقة)</label>
              <textarea class="form-control" data-path="coverLetter.attachments">${cl.attachments || ''}</textarea>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  attachFormEvents() {
    // Accordion Toggle
    const headers = this.container.querySelectorAll('.section-card-header');
    headers.forEach(h => {
      h.addEventListener('click', () => {
        h.parentElement.classList.toggle('collapsed');
      });
    });

    // Color Swatches
    const swatches = this.container.querySelectorAll('.color-swatch');
    swatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        const color = swatch.getAttribute('data-color');
        store.updateState({ accentColor: color });
      });
    });

    // Custom Color Input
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

    // Dynamic Array Item Input Changes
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
