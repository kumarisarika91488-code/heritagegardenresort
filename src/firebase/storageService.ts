import {
  compressDataUrlForFirestore,
  compressImageForFirestore,
  getMediaBlob,
} from '../utils/mediaStorage';

export type MediaSection = 'hero' | 'about' | 'rooms' | 'celebrations' | 'gallery';

const SINGLE_PHOTO_MAX_CHARS = 180_000;
const SECTION_MULTI_PHOTO_MAX_CHARS = 135_000;

/**
 * Compresses an uploaded photo directly to a small WebP/JPEG data URL
 * so it saves straight inside Firestore with zero Firebase Storage usage.
 */
export async function compressPhotoForSection(
  file: File,
  section: MediaSection,
  isMultiPhotoDoc = false
): Promise<string> {
  const budget = isMultiPhotoDoc
    ? SECTION_MULTI_PHOTO_MAX_CHARS
    : section === 'gallery'
      ? 160_000
      : SINGLE_PHOTO_MAX_CHARS;
  return compressImageForFirestore(file, budget);
}

/**
 * Prepares any photo reference for saving into Firestore:
 * - Keeps HTTPS URLs and static repo asset paths as-is.
 * - Re-compresses data:image URIs if larger than the section budget.
 * - Reads legacy IndexedDB `idb:...` blobs and compresses them inline for Firestore.
 */
export async function preparePhotoRefForFirestore(
  mediaRef: string | undefined,
  maxChars = SINGLE_PHOTO_MAX_CHARS
): Promise<string> {
  if (!mediaRef) return '';
  const trimmed = mediaRef.trim();
  if (!trimmed) return '';

  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('/assets/')
  ) {
    return trimmed.slice(0, 1500);
  }

  if (trimmed.startsWith('data:image/')) {
    if (
      trimmed.length <= maxChars &&
      /^data:image\/(jpeg|jpg|png|webp);base64,/.test(trimmed)
    ) {
      return trimmed;
    }
    return compressDataUrlForFirestore(trimmed, maxChars);
  }

  if (trimmed.startsWith('idb:')) {
    const blob = await getMediaBlob(trimmed);
    if (!blob || !blob.type.startsWith('image/')) return '';
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read saved photo.'));
      reader.onload = () =>
        resolve(typeof reader.result === 'string' ? reader.result : '');
      reader.readAsDataURL(blob);
    });
    return compressDataUrlForFirestore(dataUrl, maxChars);
  }

  return '';
}

/**
 * Validates video references (external HTTPS URLs or static paths only).
 * Firebase Storage is not used, and videos are too large for Firestore documents.
 */
export function normalizeVideoRefForFirestore(
  mediaRef: string | undefined
): string {
  if (!mediaRef) return '';
  const trimmed = mediaRef.trim();
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('/assets/')
  ) {
    return trimmed.slice(0, 1500);
  }
  return '';
}
