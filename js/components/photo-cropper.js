/**
 * Wadifa Builder - Interactive Canvas Photo Cropper & AI Studio Enhancer Module
 * Pure Vanilla JavaScript HTML5 Canvas Image Cropper & Filters (No external dependencies)
 */

import { store } from '../state.js';
import { showToast } from '../utils/dom.js';

export class PhotoCropperModal {
  constructor() {
    this.modalEl = null;
    this.canvas = null;
    this.ctx = null;
    this.image = null;
    
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.isDragging = false;
    this.startX = 0;
    this.startY = 0;

    this.activeFilter = 'none'; // 'none' | 'enhance' | 'bw' | 'warm' | 'studio'

    this.createModalDOM();
  }

  createModalDOM() {
    const modalHTML = `
      <div class="modal-overlay" id="photo-cropper-modal">
        <div class="modal-container" style="max-width:540px;">
          <div class="modal-header">
            <h3 class="modal-title" style="display:flex; align-items:center; gap:0.5rem;">
              <span>📸</span> AI Photo Studio & Cropper
            </h3>
            <button class="modal-close" id="cropper-close-btn">&times;</button>
          </div>
          <div class="modal-body" style="text-align:center;">
            <div id="cropper-dropzone" class="photo-dropzone">
              <p style="font-size:1rem; font-weight:700;">📷 Drag & Drop Headshot or <strong>Click to Upload</strong></p>
              <p style="font-size:0.8rem; color:var(--text-muted); margin-top:0.35rem;">Supports JPG, PNG, WEBP</p>
              <input type="file" id="cropper-file-input" accept="image/*" style="display:none;">
            </div>

            <div id="cropper-canvas-wrapper" class="hidden" style="margin-top:0.5rem;">
              <canvas id="cropper-canvas" width="280" height="280" style="border:2px solid var(--accent-color); border-radius:50%; cursor:grab; touch-action:none; box-shadow:var(--shadow-md);"></canvas>
              
              <div style="margin-top:1rem; display:flex; align-items:center; gap:0.75rem; justify-content:center;">
                <span style="font-size:0.85rem; font-weight:600;">🔍 Zoom:</span>
                <input type="range" id="cropper-zoom-slider" min="0.5" max="3" step="0.05" value="1" style="width:180px;">
              </div>

              <!-- AI Studio Filters Selection Toolbar -->
              <div style="margin-top:1.1rem; border-top:1px solid var(--border-color); padding-top:0.85rem;">
                <div style="font-size:0.825rem; font-weight:700; color:var(--text-secondary); margin-bottom:0.5rem;">✨ AI Studio Enhancers & Filters</div>
                <div style="display:flex; gap:0.4rem; justify-content:center; flex-wrap:wrap;">
                  <button class="btn btn-ghost btn-sm filter-chip active" data-filter="none">Original</button>
                  <button class="btn btn-ghost btn-sm filter-chip" data-filter="enhance">✨ Auto-Enhance</button>
                  <button class="btn btn-ghost btn-sm filter-chip" data-filter="bw">🏢 B&W Executive</button>
                  <button class="btn btn-ghost btn-sm filter-chip" data-filter="warm">🔥 Warm Skin</button>
                  <button class="btn btn-ghost btn-sm filter-chip" data-filter="studio">🌟 Studio Background</button>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="cropper-cancel-btn">Cancel</button>
            <button class="btn btn-primary" id="cropper-save-btn" disabled>Save Profile Photo</button>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    this.modalEl = document.getElementById('photo-cropper-modal');
    this.canvas = document.getElementById('cropper-canvas');
    this.ctx = this.canvas.getContext('2d');

    this.attachEvents();
  }

  attachEvents() {
    const fileInput = document.getElementById('cropper-file-input');
    const dropzone = document.getElementById('cropper-dropzone');
    const closeBtn = document.getElementById('cropper-close-btn');
    const cancelBtn = document.getElementById('cropper-cancel-btn');
    const saveBtn = document.getElementById('cropper-save-btn');
    const zoomSlider = document.getElementById('cropper-zoom-slider');

    dropzone.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        this.loadImage(e.target.files[0]);
      }
    });

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        this.loadImage(e.dataTransfer.files[0]);
      }
    });

    zoomSlider.addEventListener('input', (e) => {
      this.scale = parseFloat(e.target.value);
      this.drawCanvas();
    });

    // AI Filter Chips Selection
    const filterChips = this.modalEl.querySelectorAll('.filter-chip');
    filterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.activeFilter = chip.getAttribute('data-filter');
        this.drawCanvas();
      });
    });

    // Canvas Panning Events
    this.canvas.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.startX = e.clientX - this.offsetX;
      this.startY = e.clientY - this.offsetY;
      this.canvas.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      this.offsetX = e.clientX - this.startX;
      this.offsetY = e.clientY - this.startY;
      this.drawCanvas();
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
      if (this.canvas) this.canvas.style.cursor = 'grab';
    });

    closeBtn.addEventListener('click', () => this.hide());
    cancelBtn.addEventListener('click', () => this.hide());

    saveBtn.addEventListener('click', () => {
      if (!this.image) return;
      const dataURL = this.canvas.toDataURL('image/png');
      store.updateState(state => ({
        ...state,
        resume: {
          ...state.resume,
          personal: {
            ...state.resume.personal,
            photo: dataURL
          }
        }
      }));
      showToast('Enhanced profile photo saved!', 'success');
      this.hide();
    });
  }

  loadImage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.image = new Image();
      this.image.onload = () => {
        document.getElementById('cropper-dropzone').classList.add('hidden');
        document.getElementById('cropper-canvas-wrapper').classList.remove('hidden');
        document.getElementById('cropper-save-btn').removeAttribute('disabled');
        this.scale = 1;
        this.offsetX = 0;
        this.offsetY = 0;
        this.activeFilter = 'none';
        this.drawCanvas();
      };
      this.image.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  drawCanvas() {
    if (!this.image) return;
    const width = this.canvas.width;
    const height = this.canvas.height;

    this.ctx.clearRect(0, 0, width, height);
    this.ctx.save();

    // Studio Background Fill filter
    if (this.activeFilter === 'studio') {
      const grad = this.ctx.createRadialGradient(width/2, height/2, 10, width/2, height/2, width/2);
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(1, '#0f172a');
      this.ctx.fillStyle = grad;
      this.ctx.fillRect(0, 0, width, height);
    }

    // Circular crop clip mask
    this.ctx.beginPath();
    this.ctx.arc(width / 2, height / 2, width / 2, 0, Math.PI * 2);
    this.ctx.clip();

    // Apply Canvas Filters
    if (this.activeFilter === 'enhance') {
      this.ctx.filter = 'brightness(1.08) contrast(1.15) saturate(1.1)';
    } else if (this.activeFilter === 'bw') {
      this.ctx.filter = 'grayscale(100%) contrast(1.25) brightness(1.05)';
    } else if (this.activeFilter === 'warm') {
      this.ctx.filter = 'sepia(25%) contrast(1.1) brightness(1.05)';
    } else {
      this.ctx.filter = 'none';
    }

    const imgWidth = this.image.width * this.scale;
    const imgHeight = this.image.height * this.scale;
    const x = (width - imgWidth) / 2 + this.offsetX;
    const y = (height - imgHeight) / 2 + this.offsetY;

    this.ctx.drawImage(this.image, x, y, imgWidth, imgHeight);
    this.ctx.restore();
  }

  show() {
    this.modalEl.classList.add('active');
  }

  hide() {
    this.modalEl.classList.remove('active');
  }
}

export const photoCropper = new PhotoCropperModal();
