const STORAGE_KEY = "penca_app_data";

export function loadRawData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveRawData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function clearRawData() {
  localStorage.removeItem(STORAGE_KEY);
}
