const DB_NAME = 'chris_precious_anniversary_db';
const DB_VERSION = 1;
const STORE_MEDIA = 'media_store';
const CAPTIONS_STORAGE_KEY = 'chris_precious_captions_v1';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_MEDIA)) {
        db.createObjectStore(STORE_MEDIA);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveMediaItem(key: string, value: string): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readwrite');
      tx.objectStore(STORE_MEDIA).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    try {
      localStorage.setItem(`cp_media_${key}`, value);
    } catch {
      // Ignore quota errors gracefully
    }
  }
}

export async function loadAllMediaPhotos(): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readonly');
      const store = tx.objectStore(STORE_MEDIA);
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (cursor) {
          const k = String(cursor.key);
          if (k.startsWith('photo:')) {
            result[k.replace('photo:', '')] = String(cursor.value);
          }
          cursor.continue();
        } else {
          resolve();
        }
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('cp_media_photo:')) {
        const val = localStorage.getItem(k);
        if (val) result[k.replace('cp_media_photo:', '')] = val;
      }
    }
  }
  return result;
}

export async function clearAllMediaPhotos(): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readwrite');
      const store = tx.objectStore(STORE_MEDIA);
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (cursor) {
          if (String(cursor.key).startsWith('photo:')) {
            cursor.delete();
          }
          cursor.continue();
        } else {
          resolve();
        }
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Fallback
  }
  const keysToRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('cp_media_photo:')) keysToRemove.push(k);
  }
  keysToRemove.forEach((k) => localStorage.removeItem(k));
}

export async function saveAudioTrack(name: string, dataUrl: string): Promise<void> {
  await saveMediaItem('audio:track', JSON.stringify({ name, dataUrl }));
}

export async function loadAudioTrack(): Promise<{ name: string; dataUrl: string } | null> {
  try {
    const db = await openDB();
    const raw = await new Promise<string | null>((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readonly');
      const req = tx.objectStore(STORE_MEDIA).get('audio:track');
      req.onsuccess = () => resolve(req.result ? String(req.result) : null);
      req.onerror = () => reject(req.error);
    });
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const EXTRA_GALLERY_KEY = 'chris_precious_extra_gallery_v1';

export function loadExtraGalleryIds(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(EXTRA_GALLERY_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveExtraGalleryIds(ids: string[]): void {
  try {
    localStorage.setItem(EXTRA_GALLERY_KEY, JSON.stringify(ids));
  } catch {
    // Ignore
  }
}

export function loadCaptions(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(CAPTIONS_STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveCaptions(captions: Record<string, string>): void {
  try {
    localStorage.setItem(CAPTIONS_STORAGE_KEY, JSON.stringify(captions));
  } catch {
    // Ignore
  }
}

export function compressImageFile(file: File, maxSize = 1400, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => reject(new Error('Image decode failed'));
      img.src = String(ev.target?.result || '');
    };
    reader.onerror = () => reject(new Error('File read failed'));
    reader.readAsDataURL(file);
  });
}
