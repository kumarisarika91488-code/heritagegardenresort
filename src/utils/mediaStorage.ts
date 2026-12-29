/**
 * Browser-persistent media helpers for the Admin Panel.
 * - Compresses large uploaded images automatically via HTMLCanvasElement.
 * - Stores large videos and media blobs in IndexedDB so uploads survive page refreshes
 *   without hitting localStorage's ~5MB quota or Firestore's 1MiB document cap.
 */

const DB_NAME = 'hgr_cms_db';
const DB_VERSION = 1;
const MEDIA_STORE = 'media_blobs';
const STATE_STORE = 'site_state';

function openCmsDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(MEDIA_STORE)) {
        db.createObjectStore(MEDIA_STORE);
      }
      if (!db.objectStoreNames.contains(STATE_STORE)) {
        db.createObjectStore(STATE_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveMediaBlob(blob: Blob, prefix = 'media'): Promise<string> {
  const id = `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const db = await openCmsDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, 'readwrite');
    tx.objectStore(MEDIA_STORE).put(blob, id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  return `idb:${id}`;
}

export async function getMediaBlob(ref: string): Promise<Blob | null> {
  if (!ref.startsWith('idb:')) return null;
  const id = ref.slice(4);
  const db = await openCmsDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, 'readonly');
    const req = tx.objectStore(MEDIA_STORE).get(id);
    req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
    req.onerror = () => reject(req.error);
  });
}

export async function deleteMediaBlob(ref: string): Promise<void> {
  if (!ref.startsWith('idb:')) return;
  const id = ref.slice(4);
  try {
    const db = await openCmsDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE, 'readwrite');
      tx.objectStore(MEDIA_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Non-fatal cleanup error
  }
}

export async function saveStateBackup<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openCmsDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STATE_STORE, 'readwrite');
      tx.objectStore(STATE_STORE).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Non-fatal fallback
  }
}

export async function loadStateBackup<T>(key: string): Promise<T | null> {
  try {
    const db = await openCmsDb();
    return await new Promise<T | null>((resolve, reject) => {
      const tx = db.transaction(STATE_STORE, 'readonly');
      const req = tx.objectStore(STATE_STORE).get(key);
      req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

/**
 * Automatically compresses uploaded photos down to crisp web dimensions
 * so mobile camera photos upload fast and reliably without failing.
 */
export async function compressImageToDataUrl(
  file: File,
  maxWidth = 1440,
  quality = 0.8
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.onload = () => {
      const src = typeof reader.result === 'string' ? reader.result : '';
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        try {
          const webp = canvas.toDataURL('image/webp', quality);
          if (webp.startsWith('data:image/webp')) {
            resolve(webp);
            return;
          }
        } catch {
          // Fall through to JPEG
        }
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Loads an image src (data URL or blob URL) and adaptively compresses it via Canvas
 * until the resulting data:image/webp or data:image/jpeg base64 URI fits strictly
 * below `maxChars` so it can be safely stored directly inside Firestore documents.
 */
export async function compressDataUrlForFirestore(
  src: string,
  maxChars = 140_000
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onerror = () => reject(new Error('Invalid image file.'));
    img.onload = () => {
      const origW = img.naturalWidth || img.width || 1200;
      const origH = img.naturalHeight || img.height || 800;

      const widthSteps = [1280, 1080, 920, 780, 640, 520, 420];
      const qualitySteps = [0.74, 0.66, 0.58, 0.5, 0.42, 0.34, 0.28];

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        if (src.length <= maxChars) {
          resolve(src);
        } else {
          reject(new Error('Browser could not compress this photo.'));
        }
        return;
      }

      const tryEncode = (targetW: number, quality: number): string => {
        const w = Math.min(origW, targetW);
        const h = Math.max(1, Math.round((origH * w) / origW));
        canvas.width = w;
        canvas.height = h;
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        try {
          const webp = canvas.toDataURL('image/webp', quality);
          if (webp.startsWith('data:image/webp;base64,')) {
            return webp;
          }
        } catch {
          // Fall through to JPEG
        }
        return canvas.toDataURL('image/jpeg', quality);
      };

      // Try crisp dimensions first, then step down until within budget
      let smallest = '';
      for (const targetW of widthSteps) {
        for (const quality of qualitySteps) {
          const encoded = tryEncode(targetW, quality);
          if (!smallest || encoded.length < smallest.length) {
            smallest = encoded;
          }
          if (encoded.length <= maxChars) {
            resolve(encoded);
            return;
          }
        }
      }

      if (smallest && smallest.length <= maxChars) {
        resolve(smallest);
        return;
      }

      reject(
        new Error(
          'This photo is too detailed to compress small enough for Firestore. Please choose a simpler or smaller photo.'
        )
      );
    };
    img.src = src;
  });
}

/**
 * Compresses an uploaded photo file directly into a small Firestore-ready
 * base64 data URL (WebP with JPEG fallback). Works with zero Firebase Storage.
 */
export async function compressImageForFirestore(
  file: File,
  maxChars = 140_000
): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid photo file (JPG, PNG, or WebP).');
  }
  const src = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected photo.'));
    reader.onload = () =>
      resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.readAsDataURL(file);
  });
  return compressDataUrlForFirestore(src, maxChars);
}

/**
 * Estimates byte size of a base64 data URL string for clear UI feedback.
 */
export function estimateDataUrlBytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) return dataUrl.length;
  return Math.round(((dataUrl.length - commaIdx - 1) * 3) / 4);
}

export async function compressImageAndStore(file: File): Promise<string> {
  return compressImageForFirestore(file, 140_000);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
