import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { requireSessionUser, jsonError } from "@/app/api/_utils";
import { getWorkspace } from "@/lib/workspace";
import { enabled } from "@/lib/plans";

const files = [
  "floor-plan.html",
  "walk.html",
  "survey-demo.html",
  "inspection.js",
  "studio.js",
  "material-catalogue.js",
];
export async function GET(
  req: Request,
  { params }: { params: Promise<{ asset: string }> },
) {
  const { asset } = await params;
  if (!files.includes(asset) && asset !== "export")
    return jsonError("Unknown asset", 404);
  const session = await requireSessionUser();
  const page = asset.endsWith(".html");
  const headers = { "Cache-Control": "private, no-store", Vary: "Cookie" };
  const go = (path: string) =>
    new Response(null, {
      status: 307,
      headers: { ...headers, Location: path },
    });
  if (!session.ok || session.user.role !== "CONTRACTOR")
    return page
      ? go("/?signin=1")
      : jsonError("Contractor sign-in required", 403);
  const tier = enabled(await getWorkspace(session.user.id));
  if (!tier?.design)
    return page
      ? go("/contractor/subscription?feature=design")
      : jsonError("Professional or AI Studio required", 403);
  if (asset === "export")
    return new Response(null, { status: tier.inspection ? 204 : 403, headers });
  let data = await readFile(join(process.cwd(), "public", asset), "utf8");
  if (page && tier.inspection)
    data = data.replace('<html lang="en">', '<html lang="en" data-film="yes">');
  return new Response(data, {
    headers: {
      ...headers,
      "Content-Type":
        (page ? "text/html" : "text/javascript") + "; charset=utf-8",
    },
  });
}
