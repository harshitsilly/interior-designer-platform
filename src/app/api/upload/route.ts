import { randomUUID, createHash } from "node:crypto";
import { NextRequest } from "next/server";
import { jsonError, projectVisibilityWhere, requireSessionUser, type ApiSessionUser } from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";
import { workerStorage } from "@/lib/worker-media";

const bucket = "workspace-media-private";
const types = new Map([
  ["image/jpeg", "jpg"], ["image/png", "png"], ["image/webp", "webp"],
  ["image/gif", "gif"], ["video/mp4", "mp4"], ["video/webm", "webm"],
  ["video/quicktime", "mov"], ["audio/mp4", "m4a"], ["audio/webm", "webm"],
  ["audio/ogg", "ogg"], ["audio/mpeg", "mp3"], ["audio/wav", "wav"],
]);
const ownerKey = (id: string) => createHash("sha256").update(id).digest("hex");

async function privateStorage(create = false) {
  const storage = workerStorage();
  let state = await storage.getBucket(bucket);
  if (create && state.error) {
    await storage.createBucket(bucket, { public: false, fileSizeLimit: 4000000 });
    state = await storage.getBucket(bucket);
  }
  if (!state.data || state.data.public) throw new Error("Private storage unavailable");
  return storage.from(bucket);
}

export async function POST(request: NextRequest) {
  const session = await requireSessionUser();
  if (!session.ok) return session.response;
  try {
    const data = await request.formData();
    const file = data.get("file");
    const target = data.get("bucket");
    if (!(file instanceof File) || !file.size || file.size > 4000000)
      return jsonError("Choose a file up to 4 MB.");
    const type = file.type.split(";")[0].toLowerCase();
    const ext = types.get(type);
    if (!ext || !(target === "voice-memos" ? type.startsWith("audio/") :
      target === "progress-photos" && /^(video|image)\//.test(type)))
      return jsonError("Unsupported attachment.");
    const path = ownerKey(session.user.id) + "/" + randomUUID() + "." + ext;
    const storage = await privateStorage(true);
    const result = await storage.upload(path, await file.arrayBuffer(), { contentType: type, upsert: false });
    if (result.error) throw result.error;
    return Response.json({ url: new URL("/api/upload?media=" + path, request.url).href, path });
  } catch {
    return jsonError("Unable to save a private attachment.", 503);
  }
}

// An upload is visible only to its uploader until linked by its creator to
// a project. Matching the creator also prevents copying URLs to gain access.
async function canRead(user: ApiSessionUser, owner: string, url: string) {
  if (ownerKey(user.id) === owner) return true;
  const project = projectVisibilityWhere(user);
  if (user.role === "CONTRACTOR") {
    const update = await prisma.progressUpdate.findFirst({
      where: { project, mediaUrl: url }, select: { authorId: true },
    });
    if (update && ownerKey(update.authorId) === owner) return true;
  }
  if (user.role === "LABOR") {
    const order = await prisma.workOrder.findFirst({
      where: { project, voiceMemoUrl: url, laborAssignments: { some: { laborUserId: user.id } } },
      select: { createdById: true },
    });
    return !!order && ownerKey(order.createdById) === owner;
  }
  const change = await prisma.improvementRequest.findFirst({
    where: { project, mediaUrl: url }, select: { requestedById: true },
  });
  return !!change && ownerKey(change.requestedById) === owner;
}

export async function GET(request: NextRequest) {
  const session = await requireSessionUser();
  if (!session.ok) return session.response;
  const path = request.nextUrl.searchParams.get("media") ?? "";
  if (!/^[a-f0-9]{64}\/[a-f0-9-]{36}\.[a-z0-9]{3,4}$/.test(path))
    return jsonError("Attachment not found", 404);
  try {
    if (!(await canRead(session.user, path.split("/")[0], request.url)))
      return jsonError("Attachment not found", 404);
    const { data } = await (await privateStorage()).download(path);
    if (!data || !types.has(data.type.split(";")[0])) return jsonError("Attachment not found", 404);
    return new Response(data, { headers: {
      "Content-Type": data.type, "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; sandbox",
    } });
  } catch {
    return jsonError("Private attachment unavailable", 503);
  }
}
