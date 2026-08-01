/**
 * Wadifa Builder - Interactive Canvas Photo Cropper Module
 * Pure Vanilla JavaScript HTML5 Canvas Image Cropper (No external libraries)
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

    this.createModalDOM();
  }

  createModalDOM() {
    const modalHTML = `
      <div class="modal-overlay" id="photo-cropper-modal">
        <div class="modal-container" style="max-width:500px;">
          <div class="modal-header">
            <h3 class="modal-title" data-i18n="buttons.cropPhoto">Crop Profile Photo</h3>
            <button class="modal-close" id="cropper-close-btn">&times;</button>
          </div>
          <div class="modal-body" style="text-align:center;">
            <div id="cropper-dropzone" class="photo-dropzone">
              <p>📷 Drag & Drop image here or <strong>Click to Upload</strong></p>
              <input type="file" id="cropper-file-input" accept="image/*" style="display:none;">
            </div>

            <div id="cropper-canvas-wrapper" class="hidden" style="margin-top:1rem;">
              <canvas id="cropper-canvas" width="300" height="300" style="border:1px solid #cbd5e1; border-radius:50%; cursor:grab; touch-action:none;"></canvas>
              <div style="margin-top:1rem; display:flex; align-items:center; gap:0.75rem; justify-content:center;">
                <span>🔍 Zoom:</span>
                <input type="range" id="cropper-zoom-slider" min="0.5" max="3" step="0.05" value="1" style="width:200px;">
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="cropper-cancel-btn">Cancel</button>
            <button class="btn btn-primary" id="cropper-save-btn" disabled>Save Photo</button>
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
      showToast('Profile photo updated!', 'success');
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

    // Draw circular mask clip
    this.ctx.beginPath();
    this.ctx.arc(width / 2, height / 2, width / 2, 0, Math.PI * 2);
    this.ctx.clip();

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
