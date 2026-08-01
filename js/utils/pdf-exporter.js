/**
 * Wadifa Builder - PDF Exporter Engine
 * Wraps html2pdf.js with 300 DPI resolution scale, A4 portrait metrics & page break controls.
 */

/**
 * Downloads the current paper preview as a crisp A4 PDF.
 * @param {HTMLElement} element - The document paper DOM element.
 * @param {string} filename - Desired PDF file name.
 * @returns {Promise<void>}
 */
export async function generatePDF(element, filename = 'document.pdf') {
  if (!window.html2pdf) {
    throw new Error('html2pdf library is not loaded. Please check internet connection.');
  }

  // Clone element to prevent UI flickering during rendering
  const opt = {
    margin: [0, 0, 0, 0], // Exact A4 margins defined inside CSS
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 3, // 300 DPI high-definition canvas scaling
      useCORS: true,
      logging: false,
      letterRendering: true,
      windowWidth: 794 // 210mm in pixels at 96DPI
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
      compress: true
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
  }
}
