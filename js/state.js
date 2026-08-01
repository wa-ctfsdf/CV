/**
 * Wadifa Builder - Observable State Manager
 * Supports Undo/Redo history stack, LocalStorage sync, and Pub-Sub notifications.
 */

import { saveStateToStorage, loadStateFromStorage } from './utils/storage.js';
import { SAMPLE_DATA } from './data/sample-data.js';

const MAX_HISTORY = 30;

class StateStore {
  constructor() {
    this.listeners = [];
    this.history = [];
    this.historyIndex = -1;

    // Default Initial State
    this.state = {
      activeDocType: 'resume', // 'resume' | 'coverLetter'
      activeLanguage: 'ar',
      theme: 'light', // 'light' | 'dark'

      // Styling & Customization Preferences
      accentColor: '#2563eb',
      fontFamily: "'Inter', 'Cairo', sans-serif",
      fontSize: 'normal', // 'compact' | 'normal' | 'large'
      
      // Selected Templates
      // Global template identifier (Canva‑style gallery). Legacy fields kept for backward compatibility.
      activeTemplateId: 'tpl-resume-chron', // default – will be overwritten by URL param if present
      resumeTemplate: 'modern', // legacy fallback
      coverLetterTemplate: 'standard', // legacy fallback

      // Section Order
      resumeSectionOrder: ['personal', 'experience', 'education', 'skills', 'languages', 'projects'],

      // Resume Content Data
      resume: {
        personal: {
          fullName: '',
          title: '',
          email: '',
          phone: '',
          location: '',
          website: '',
          summary: '',
          photo: ''
        },
        experience: [],
        education: [],
        skills: [],
        languages: [],
        projects: []
      },

      // Cover Letter Content Data
      coverLetter: {
        type: 'standard', // 'standard' | 'morocco' | 'executive'
        senderName: '',
        senderTitle: '',
        senderEmail: '',
        senderPhone: '',
        senderAddress: '',
        cin: '',
        recipientName: '',
        recipientOrg: '',
        recipientAddress: '',
        recipientTitle: '',
        locationDate: '',
        date: '',
        subject: '',
        reference: '',
        body: '',
        attachments: '',
        signOff: ''
      }
    };

    this.init();
  }

  init() {
    // Try restoring state from local storage
    const saved = loadStateFromStorage();
    if (saved) {
      this.state = { ...this.state, ...saved };
    } else {
      // Load default sample data for initial launch
      this.loadSampleData('ar');
    }

    // Apply URL template param if present
    const urlParams = new URLSearchParams(window.location.search);
    const tmpl = urlParams.get('template');
    if (tmpl) {
      this.state.activeTemplateId = tmpl;
    }

    this.pushHistory();
  }

  getState() {
    return this.state;
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(fn => fn(this.state));
    saveStateToStorage(this.state);
  }

  updateState(updater, recordHistory = true) {
    if (typeof updater === 'function') {
      this.state = updater(this.state);
    } else {
      this.state = { ...this.state, ...updater };
    }

    if (recordHistory) {
      this.pushHistory();
    }

    this.notify();
  }

  pushHistory() {
    // Truncate redo stack if we were in middle of history
    if (this.historyIndex < this.history.length - 1) {
      this.history = this.history.slice(0, this.historyIndex + 1);
    }

    // Push deep copy of current state
    this.history.push(JSON.parse(JSON.stringify(this.state)));
    if (this.history.length > MAX_HISTORY) {
      this.history.shift();
    } else {
      this.historyIndex++;
    }
  }

  undo() {
    if (this.canUndo()) {
      this.historyIndex--;
      this.state = JSON.parse(JSON.stringify(this.history[this.historyIndex]));
      this.notify();
    }
  }

  redo() {
    if (this.canRedo()) {
      this.historyIndex++;
      this.state = JSON.parse(JSON.stringify(this.history[this.historyIndex]));
      this.notify();
    }
  }

  canUndo() {
    return this.historyIndex > 0;
  }

  canRedo() {
    return this.historyIndex < this.history.length - 1;
  }

  resetForm() {
    this.updateState(state => ({
      ...state,
      resume: {
        personal: { fullName: '', title: '', email: '', phone: '', location: '', website: '', summary: '', photo: '' },
        experience: [],
        education: [],
        skills: [],
        languages: [],
        projects: []
      },
      coverLetter: {
        type: 'standard',
        senderName: '', senderTitle: '', senderEmail: '', senderPhone: '', senderAddress: '', cin: '',
        recipientName: '', recipientOrg: '', recipientAddress: '', recipientTitle: '', locationDate: '',
        date: '', subject: '', reference: '', body: '', attachments: '', signOff: ''
      }
    }));
  }

  loadSampleData(lang = 'ar') {
    const sample = SAMPLE_DATA[lang] || SAMPLE_DATA['ar'];
    this.updateState(state => ({
      ...state,
      activeLanguage: lang,
      resume: JSON.parse(JSON.stringify(sample.resume)),
      coverLetter: {
        ...state.coverLetter,
        ...JSON.parse(JSON.stringify(sample.coverLetter.standard)),
        ...JSON.parse(JSON.stringify(sample.coverLetter.morocco))
      }
    }));
  }
}

export const store = new StateStore();
