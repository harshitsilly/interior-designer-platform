import { createClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";

export const workerBucket = "worker-report-private";
export function workerStorage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Private worker storage is not configured");
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  }).storage;
}
export async function storeWorkerMedia(
  key: string,
  kind: "photo" | "voice",
  file: File,
) {
  const storage = workerStorage();
  const bucket = await storage.getBucket(workerBucket);
  if (bucket.error) {
    await storage.createBucket(workerBucket, {
      public: false,
      fileSizeLimit: 2500000,
    });
    const checked = await storage.getBucket(workerBucket);
    if (checked.error || checked.data.public)
      throw new Error("Private worker storage is unavailable");
  } else if (bucket.data.public) {
    throw new Error("Private worker storage is unavailable");
  }
  const bytes = Buffer.from(await file.arrayBuffer());
  const hash = createHash("sha256")
    .update(file.type)
    .update(bytes)
    .digest("hex");
  const path = key + "/" + kind + "-" + hash;
  const uploaded = await storage
    .from(workerBucket)
    .upload(path, bytes, { contentType: file.type, upsert: true });
  if (uploaded.error)
    throw new Error("Worker attachment could not be uploaded");
  return "/api/worker-media/" + key + "-" + kind + "?v=" + hash;
}
