/**
 * Wadifa Builder - Storage Utilities
 * Handles LocalStorage auto-save, JSON Export & Import operations.
 */

const STORAGE_KEY = 'wadifa_builder_state_v1';

/**
 * Saves application state to LocalStorage.
 * @param {Object} state 
 */
export function saveStateToStorage(state) {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (err) {
    console.error('Failed to save state to LocalStorage:', err);
  }
}

/**
 * Loads application state from LocalStorage.
 * @returns {Object|null}
 */
export function loadStateFromStorage() {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return null;
    return JSON.parse(serialized);
  } catch (err) {
    console.error('Failed to load state from LocalStorage:', err);
    return null;
  }
}

/**
 * Exports state object as a downloadable JSON file.
 * @param {Object} state 
 * @param {string} filename 
 */
export function exportStateAsJSON(state, filename = 'wadifa-cv-data.json') {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", filename);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

/**
 * Reads a JSON file uploaded by the user.
 * @param {File} file 
 * @returns {Promise<Object>}
 */
export function importStateFromJSON(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        resolve(parsed);
      } catch (err) {
        reject(new Error('Invalid JSON file format.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsText(file);
  });
}
