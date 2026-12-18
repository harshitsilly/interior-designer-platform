import { cookies } from "next/headers";
import { keyCookie, unseal } from "@/lib/router-session";
import Link from "next/link";
import { Camera, DraftingCompass, Plus, FileText } from "lucide-react";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

export default async function StudioPage({
  searchParams,
}: {
  searchParams: Promise<{ tool?: string; connection?: string }>;
}) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const connected = !!unseal(
    user.id,
    keyCookie,
    (await cookies()).get(keyCookie)?.value,
  );
  const result = (await searchParams).connection;
  const diary = (await searchParams).tool === "diary";
  const projects = await prisma.$queryRaw<
    Array<{
      id: string;
      name: string;
      status: string;
      version: number | null;
      saved: Date | null;
    }>
  >`
    SELECT p."id", p."name", p."status", f."version", f."updatedAt" AS "saved"
    FROM "Project" p LEFT JOIN "ProjectFloorPlan" f ON f."projectId" = p."id"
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
              : "Measure the room, place furniture in 2D and review the design in 3D."}
          </p>
        </div>
        <Link className="cs-btn" href="/contractor/projects?create=1">
          <Plus size={18} /> New project
        </Link>
      </header>
      <nav className="cs-tabs" aria-label="Project tools">
        <Link
          href="/contractor/studio"
          aria-current={!diary ? "page" : undefined}
        >
          Floor plans
        </Link>
        <Link
          href="/contractor/studio?tool=diary"
          aria-current={diary ? "page" : undefined}
        >
          Site diaries
        </Link>
      </nav>
      <article id="ai">
        <h2>OpenRouter · {connected ? "Connected" : "Free AI tools"}</h2>
        {result === "failed" && (
          <p role="alert">Connection failed or expired. Please reconnect.</p>
        )}
        {result === "removed" && (
          <p role="status">
            Disconnected here. Revoke the key in OpenRouter settings to remove
            it there too.
          </p>
        )}
        <p>
          Gemma 4 31B · Bill reading and editable room layouts. Free requests
          only. Your connection lasts up to 30 days in this browser. Use
          redacted examples only. Providers may retain or train on submitted
          data.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <form method="post" action="/api/interior-ai/connect">
            <button className="cs-btn" type="submit">
              {connected ? "Reconnect" : "Connect OpenRouter"}
            </button>
          </form>
          {connected && (
            <form method="post" action="/api/interior-ai/connect?disconnect=1">
              <button className="underline">Disconnect</button>
            </form>
          )}
          <a className="underline" href="/survey-demo.html">
            Draft a room
          </a>
          <Link className="underline" href="/contractor/studio?tool=diary">
            Scan a bill
          </Link>
        </div>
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
        {projects.map(({ id, name, status, version, saved }) => {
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
                      : "No saved floor plan yet"}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  {diary ? (
                    <Link href={base + "/diary"} className="cs-btn">
                      <Camera size={18} /> Open diary
                    </Link>
                  ) : (
                    <Link href={base + "/floor-plan"} className="cs-btn">
                      <DraftingCompass size={18} />{" "}
                      {saved ? "Edit floor plan" : "Start floor plan"}
                    </Link>
                  )}
                  <Link
                    href={base + "/estimates"}
                    className="inline-flex items-center gap-2 font-medium"
                  >
                    <FileText size={17} /> Estimates
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
