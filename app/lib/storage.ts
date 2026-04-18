import type { SavedPhotoStrip } from '../types/photobooth';

const DB_NAME = 'photobooth-db';
const DB_VERSION = 1;
const STORE_NAME = 'photos';
const LAST_PHOTO_KEY = 'last-photo-strip';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveLastPhoto(photo: SavedPhotoStrip): Promise<void> {
  if (typeof window === 'undefined') return;

  const db = await openDb();

  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);

      store.put(photo, LAST_PHOTO_KEY);

      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export async function getLastPhoto(): Promise<SavedPhotoStrip | null> {
  if (typeof window === 'undefined') return null;

  const db = await openDb();

  try {
    return await new Promise<SavedPhotoStrip | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.get(LAST_PHOTO_KEY);

      request.onsuccess = () => {
        resolve((request.result as SavedPhotoStrip | undefined) ?? null);
      };
      request.onerror = () => reject(request.error);
    });
  } finally {
    db.close();
  }
}

export async function clearLastPhoto(): Promise<void> {
  if (typeof window === 'undefined') return;

  const db = await openDb();

  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);

      store.delete(LAST_PHOTO_KEY);

      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}