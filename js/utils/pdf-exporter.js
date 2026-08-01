/**
 * Wadifa Builder - PDF Exporter Engine v3.0
 * Wraps html2pdf.js with 300 DPI resolution scale, A4 portrait metrics & page break controls.
 */

/**
 * Downloads the current paper preview as a crisp A4 PDF.
 * @param {HTMLElement} element - The document paper DOM element.
 * @param {string} filename - Desired PDF file name.
 * @returns {Promise<void>}
 */
export async function exportToPDF(element, filename = 'wadifa-document.pdf') {
  if (!window.html2pdf) {
    throw new Error('html2pdf library is not loaded. Please check internet connection.');
  }

  // Reset transform before capturing so it renders at 100%
  const prevTransform = element.style.transform;
  const prevMargin    = element.style.marginBottom;
  element.style.transform   = 'scale(1)';
  element.style.marginBottom = '';

  const opt = {
    margin:   [0, 0, 0, 0],
    filename: filename,
    image:    { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale:          3,       // 300 DPI equivalent
      useCORS:        true,
      logging:        false,
      letterRendering: true,
      windowWidth:    794      // 210mm at 96dpi
    },
    jsPDF: {
      unit:        'mm',
      format:      'a4',
      orientation: 'portrait',
      compress:    true
    },
    pagebreak: {
      mode: ['avoid-all', 'css', 'legacy']
    }
  };

  try {
    await window.html2pdf().set(opt).from(element).save();
  } catch (err) {
    console.error('PDF Generation Error:', err);
    throw err;
  } finally {
    // Restore transform after export
    element.style.transform   = prevTransform;
    element.style.marginBottom = prevMargin;
  }
}

// Keep backward-compat alias
export const generatePDF = exportToPDF;
