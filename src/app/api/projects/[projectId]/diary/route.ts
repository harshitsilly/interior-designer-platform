import { createClient } from "@supabase/supabase-js";
import { requireSessionUser, jsonError } from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";
import { entry } from "@/lib/project-diary";

const bucket = "private-project-diary";
const max = 3_500_000;
const safe = /^[A-Za-z0-9_-]{1,128}$/;
const noStore = { "Cache-Control": "private, no-store" };
async function handle(
  req: Request,
  ctx: { params: Promise<{ projectId: string }> },
) {
  try {
    const auth = await requireSessionUser();
    if (!auth.ok) return auth.response;
    const { projectId } = await ctx.params;
    if (
      auth.user.role !== "CONTRACTOR" ||
      !safe.test(projectId) ||
      !safe.test(auth.user.id)
    )
      return jsonError("Forbidden", 403);
    if (
      !(await prisma.project.findFirst({
        where: { id: projectId, contractorId: auth.user.id },
        select: { id: true },
      }))
    )
      return jsonError("Project unavailable", 404);
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
      key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key)
      return jsonError("Private diary storage is not configured.", 503);
    const storage = createClient(url, key, {
      auth: { persistSession: false },
    }).storage;
    const folder = auth.user.id + "/" + projectId;
    let check = await storage.getBucket(bucket);
    if (!check.data) {
      if (req.method === "GET") {
        if (!/not found|does not exist|no such bucket/i.test(check.error?.message || ""))
          return jsonError("Private diary storage unavailable.", 503);
        return Response.json({ items: [], more: false }, { headers: noStore });
      }
      await storage.createBucket(bucket, {
        public: false,
        fileSizeLimit: max,
        allowedMimeTypes: ["image/jpeg", "application/json"],
      });
      check = await storage.getBucket(bucket);
    }
    if (check.data?.public !== false)
      return jsonError("Private diary storage unavailable.", 503);
    const store = storage.from(bucket);
    if (req.method === "GET") {
      const query = new URL(req.url).searchParams;
      const photo = query.get("photo");
      if (photo) {
        if (!safe.test(photo)) return jsonError("Invalid photo");
        const result = await store.download(
          folder + "/images/" + photo + ".jpg",
        );
        if (!result.data) return jsonError("Photo unavailable", 404);
        return new Response(result.data, {
          headers: {
            ...noStore,
            "Content-Type": "image/jpeg",
            "X-Content-Type-Options": "nosniff",
          },
        });
      }
      const offset = Number(query.get("offset") || 0);
      if (!Number.isSafeInteger(offset) || offset < 0)
        return jsonError("Invalid page");
      const rows = await store.list(folder + "/entries", {
        sortBy: { column: "name", order: "desc" },
        limit: 9,
        offset,
      });
      if (rows.error) throw rows.error;
      const items = await Promise.all(
        rows.data.slice(0, 8).map(async (row) => {
          const result = await store.download(folder + "/entries/" + row.name);
          if (!result.data) throw result.error;
          return {
            ...entry.parse(JSON.parse(await result.data.text())),
            id: row.name.slice(0, -5),
          };
        }),
      );
      return Response.json(
        { items, more: rows.data.length > 8 },
        { headers: noStore },
      );
    }
    const origin = req.headers.get("origin");
    if (!origin || new URL(origin).host !== req.headers.get("host"))
      return jsonError("Invalid origin", 403);
    if (Number(req.headers.get("content-length")) > max + 50000)
      return jsonError("Photo is too large", 413);
    const form = await req.formData();
    const photo = form.get("photo");
    const result = entry.safeParse({
      kind: form.get("kind"),
      day: form.get("day"),
      amount: form.get("amount"),
      text: form.get("text"),
      photo: !!photo,
    });
    if (!result.success) return jsonError("Review the date, amount and notes.");
    const id = Date.now() + "-" + crypto.randomUUID();
    const imagePath = folder + "/images/" + id + ".jpg";
    if (photo) {
      if (
        !(photo instanceof File) ||
        photo.size > max ||
        photo.type !== "image/jpeg"
      )
        return jsonError("Choose a JPEG under 3.5 MB.");
      const bytes = Buffer.from(await photo.arrayBuffer());
      if (
        bytes.subarray(0, 3).toString("hex") !== "ffd8ff" ||
        bytes.subarray(-2).toString("hex") !== "ffd9"
      )
        return jsonError("Invalid image.");
      const image = await store.upload(imagePath, bytes, {
        contentType: "image/jpeg",
      });
      if (image.error) throw image.error;
    }
    const saved = await store.upload(
      folder + "/entries/" + id + ".json",
      Buffer.from(JSON.stringify(result.data)),
      { contentType: "application/json" },
    );
    if (saved.error) {
      if (photo) await store.remove([imagePath]);
      throw saved.error;
    }
    return Response.json(
      { ...result.data, id },
      { status: 201, headers: noStore },
    );
  } catch {
    return jsonError("Could not reach the private diary. Please retry.", 503);
  }
}
export { handle as GET, handle as POST };
