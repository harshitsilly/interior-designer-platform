import type { WorkerReport } from "@/lib/worker-report";
export type Draft = {
  quantity: string;
  status: WorkerReport["status"];
  reason: string;
  photo: File | null;
  voice: File | null;
};
export const blankDraft: Draft = {
  quantity: "",
  status: "Continuing",
  reason: "",
  photo: null,
  voice: null,
};

async function database() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("interior-worker", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("drafts");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
export async function loadDrafts(key: string) {
  const db = await database();
  try {
    return await new Promise<Record<string, Draft>>((resolve, reject) => {
      const request = db.transaction("drafts").objectStore("drafts").get(key);
      request.onsuccess = () => resolve(request.result ?? {});
      request.onerror = () => reject(request.error);
    });
  } finally {
    db.close();
  }
}
export async function saveDrafts(key: string, drafts: Record<string, Draft>) {
  const db = await database();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction("drafts", "readwrite");
      transaction.objectStore("drafts").put(drafts, key);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}
