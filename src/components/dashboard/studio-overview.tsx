import { SiteAction } from "./site-actions";
import { sharedKey, usage, dailyCap, caps } from "@/lib/shared-ai";
import { getWorkspace } from "@/lib/workspace";
import Link from "next/link";
import { Camera, DraftingCompass, Plus } from "lucide-react";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

export async function StudioOverview({ diary = false }: { diary?: boolean }) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const [key, counts, workspace] = await Promise.all([
    sharedKey(),
    usage(user.id),
    getWorkspace(user.id),
  ]);
  const connected = !!key;
  const remaining = Math.max(
    0,
    Math.min(
      (caps[workspace.plan] || 5) - counts.mine,
      dailyCap - counts.total,
    ),
  );
  const projects = await prisma.$queryRaw<
    Array<{
      id: string;
      name: string;
      status: string;
      version: number | null;
      rooms: number;
      saved: Date | null;
    }>
  >`
    SELECT p."id", p."name", p."status", f."version", f."updatedAt" AS "saved", COALESCE(jsonb_array_length(i.draft->'rooms'),0) AS rooms
    FROM "Project" p LEFT JOIN "ProjectFloorPlan" f ON f."projectId" = p."id"
    LEFT JOIN interior_ops.project_inspections i ON i.project_id=p.id
    WHERE p."contractorId" = ${user.id}
    ORDER BY COALESCE(f."updatedAt", p."updatedAt") DESC
  `;

  return (
    <section className="cs-page">
      <header>
        <div>
          <h1>{diary ? "Choose a site diary" : "Design studio"}</h1>
          <p>
            {diary
              ? "Choose the project for your bill, photo or note."
              : "Add a flat → Inspect with a floor plan or video → Review rooms → Furnish in 2D and 3D"}
          </p>
        </div>
        {diary ? <Link className="cs-btn" href="/contractor/projects?create=1">
          <Plus size={18} /> New project
        </Link> : <SiteAction kind="New project" inspect />}
      </header>
      <article id="ai">
        <h2>
          AI assistant · {connected ? "Available" : "Awaiting platform setup"}
        </h2>
        <p>
          {diary ? "Scan bills with shared AI or on-device OCR." : "Generate editable room layouts with shared AI."}{" "}
          {connected
            ? `${remaining} free pilot requests remaining (rolling 24 hours, subject to shared availability).`
            : "Standard layouts and on-device OCR are still available."}
        </p>
        <p className="text-sm">
          Use only redacted data you have permission to share. Free model
          providers may retain inputs.
        </p>
        {!diary && <div className="mt-3"><a className="cs-btn" href="/survey-demo.html">Draft a room with AI</a></div>}
      </article>
      {!projects.length && (
        <article>
          <h2>No projects yet</h2>
          <p>
            Create your first project to keep its plans and site records
            together.
          </p>
        </article>
      )}
      <div className="cs-cards">
        {projects.map(({ id, name, status, version, saved, rooms }) => {
          const base = "/contractor/projects/" + encodeURIComponent(id);
          return (
            <article className="cs-card" key={id}>
              <div className="p-5">
                <header>
                  <h3>
                    <Link href={base}>{name}</Link>
                  </h3>
                  <span className="capitalize">
                    {status.toLowerCase().replaceAll("_", " ")}
                  </span>
                </header>
                {!diary && (
                  <p>
                    {rooms > 0 ? rooms + (rooms === 1 ? " space" : " spaces") + " · Inspection saved" : saved
                      ? "Plan v" +
                        version +
                        " · Saved " +
                        saved.toLocaleDateString("en-IN", {
                          timeZone: "Asia/Kolkata",
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "Ready for inspection"}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  {!diary && <a className="cs-btn" href={"/survey-demo.html?project="+encodeURIComponent(id)}>{rooms ? "Review inspection" : "Inspect flat"}</a>}
                  {diary ? (
                    <Link href={base + "/diary"} className="cs-btn">
                      <Camera size={18} /> Open diary
                    </Link>
                  ) : (
                    <Link href={base + "/floor-plan"} className="cs-btn">
                      <DraftingCompass size={18} />{" "}
                      {saved ? "Edit floor plan" : rooms ? "Furnish rooms" : "Open planner"}
                    </Link>
                  )}

                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
