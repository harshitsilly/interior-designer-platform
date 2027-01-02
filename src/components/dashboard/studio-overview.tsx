import { SiteAction } from "./site-actions";
import {getWorkspace} from "@/lib/workspace";
import {enabled} from "@/lib/plans";
import {monthUsage} from "@/lib/shared-ai";
import {redirect} from "next/navigation";

import Link from "next/link";
import { Camera, DraftingCompass, Plus } from "lucide-react";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

export async function StudioOverview({ diary = false }: { diary?: boolean }) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const tier=enabled(await getWorkspace(user.id));
  if(!diary&&!tier?.design)redirect("/contractor/subscription?feature=design");
  const allowance=tier?.design?monthUsage(user.id):null;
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
    <section className="cs-page in-studio-list">
      <header>
        <div>
          <h1>{diary ? "Choose a site diary" : "Design studio"}</h1>
          <p>
            {diary
              ? "Choose the project for your bill, photo or note."
              : "Choose a flat to inspect, design or present."}
          </p>
        </div>
        {diary ? <Link className="cs-btn" href="/contractor/projects?create=1">
          <Plus size={18} /> New flat
        </Link> : <SiteAction kind="New project" inspect />}
      </header>
      {!diary && <details className="in-help"><summary>Help &amp; example</summary><a className="cs-tour-example" href="/floor-plan.html?example=walk" target="_blank" rel="noopener">▶ Preview a furnished walkthrough <small>Sample · 3 rooms ↗</small></a></details>}
      {quota&&tier&&<details id="ai" className="cs-ai">
       <summary>{diary?quota.bill+" of "+tier.bill+" AI bill scans used":quota.layout+" of "+tier.layout+" AI design credits used"} this month</summary>
       <p>Only share authorised material. AI providers may retain inputs. <Link href="/contractor/subscription">Review plan and usage</Link></p>
      </details>}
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
                    {saved
                      ? "Plan v" +
                        version +
                        " · Saved " +
                        saved.toLocaleDateString("en-IN", {
                          timeZone: "Asia/Kolkata",
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : rooms > 0 ? rooms + (rooms === 1 ? " space" : " spaces") + " · Inspection saved" : "Ready for inspection"}
                  </p>
                )}
                <div className="in-studio-actions">
                  {!diary && <a className="in-review-survey" href={"/survey-demo.html?project="+encodeURIComponent(id)}>{rooms ? "Review inspection" : "Inspect flat"}</a>}
                  {diary ? (
                    <Link href={base + "/diary"} className="cs-btn">
                      <Camera size={18} /> Open diary
                    </Link>
                  ) : (
                    <Link href={base + "/floor-plan"} target="_blank" rel="noopener" className="cs-btn">
                      <DraftingCompass size={18} />{" "}
                      {saved ? "Resume design" : rooms ? "Furnish rooms ↗" : "Open planner ↗"}
                    </Link>
                  )}
                  {!diary && (!!saved || rooms>0) && <Link className="cs-tour-link" href={base+"/floor-plan?walk=1"} target="_blank" rel="noopener" aria-label={"Play walkthrough of "+name}>▶ Play walkthrough</Link>}
                  {!diary && <Link href={base+"/floor-plan?materials=1"} target="_blank" rel="noopener">Materials ↗</Link>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}