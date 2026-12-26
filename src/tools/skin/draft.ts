import type { Project } from './project';

function store<T>(mode: IDBTransactionMode, use: (box: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const opening = indexedDB.open('fluxa-skin-maker', 1);
    opening.onupgradeneeded = () => opening.result.createObjectStore('draft');
    opening.onerror = () => reject(opening.error);
    opening.onsuccess = () => {
      const db = opening.result;
      const request = use(db.transaction('draft', mode).objectStore('draft'));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.transaction!.oncomplete = () => db.close();
    };
  });
}

export const loadDraft = (): Promise<Project | undefined> => store('readonly', box => box.get('skin')).catch(() => undefined);
export const saveDraft = (project: Project) => store('readwrite', box => box.put(project, 'skin')).then(() => true, () => false);
