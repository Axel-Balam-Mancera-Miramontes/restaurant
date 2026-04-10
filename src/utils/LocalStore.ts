const memoryStore: Record<string, string> = {};

function getBrowserStorage(): Storage | null {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      return globalThis.localStorage;
    }
  } catch {
    // Ignore storage access failures in local demo mode.
  }

  return null;
}

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = getBrowserStorage()?.getItem(key) ?? memoryStore[key];
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJSON<T>(key: string, value: T) {
  try {
    const raw = JSON.stringify(value);
    const browserStorage = getBrowserStorage();

    if (browserStorage) {
      browserStorage.setItem(key, raw);
      return;
    }

    memoryStore[key] = raw;
  } catch {
    // Ignore serialization errors in local demo mode.
  }
}
