import { sources } from "@/lib/materials";
import { SiteAction } from "./site-actions";
import { sharedKey, freeAllowance } from "@/lib/shared-ai";

import Link from "next/link";
import { Camera, DraftingCompass, Plus } from "lucide-react";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

export async function StudioOverview({ diary = false }: { diary?: boolean }) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const key=await sharedKey();
  const allowance=freeAllowance(key);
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

  const quota=await allowance;
  return (
    <section className="cs-page">
      <header>
        <div>
          <h1>{diary ? "Choose a site diary" : "Design studio"}</h1>
          <p>
            {diary
              ? "Choose the project for your bill, photo or note."
              : "Select a flat to continue or add a new one."}
          </p>
        </div>
        {diary ? <Link className="cs-btn" href="/contractor/projects?create=1">
          <Plus size={18} /> New project
        </Link> : <SiteAction kind="New project" inspect />}
      </header>
      <details id="ai" className="cs-ai">
        <summary>{key ? quota ? "AI · "+quota.remaining+" of "+quota.limit+" shared requests left today" : "AI · Free + budgeted backup" : "AI setup pending"}</summary>
        <p>Free requests use the shared OpenRouter allowance. Paid fallback is limited to 25 attempts per day and 300 per rolling 30 days across the platform. Only send material you have permission to share. Providers may retain inputs.</p>
        {!diary&&<a href="/survey-demo.html">Try a sample flat →</a>}
      </details>
      {!diary&&<details className="cs-ai"><summary>Material catalogue · Laminates, paints and finishes</summary><p>Browse supplier ranges or preview finishes on a sample room. Open a project to apply and save its material selections.</p><a href="/floor-plan.html?materials=1" target="_blank" rel="noopener">Browse and try materials ↗</a><div className="mt-3 flex flex-wrap gap-3">{sources.map(s=><a key={s.brand} href={s.url} target="_blank" rel="noopener noreferrer">{s.brand} ↗</a>)}</div></details>}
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
                    <Link href={base + "/floor-plan"} target="_blank" rel="noopener" className="cs-btn">
                      <DraftingCompass size={18} />{" "}
                      {saved ? "Edit floor plan" : rooms ? "Furnish rooms ↗" : "Open planner ↗"}
                    </Link>
                  )}
                  {!diary&&<Link href={base+"/floor-plan?materials=1"} target="_blank" rel="noopener">Materials ↗</Link>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
