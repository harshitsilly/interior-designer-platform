import { canDesign } from "@/lib/plan-access";
import { notFound, redirect } from "next/navigation";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

export default async function ProjectFloorPlan({
  params,
  searchParams,
}: {
  params: Promise<{ projectId: string }>;
  searchParams: Promise<{ materials?: string; walk?: string; "3d"?: string }>;
}) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  if (!(await canDesign(user.id)))
    redirect("/contractor/subscription?feature=design");
  const { projectId } = await params;
  const project = await prisma.project.findFirst({
    where: { id: projectId, contractorId: user.id },
    select: { id: true, name: true, status: true },
  });
  if (!project) notFound();
  const options = await searchParams;
  const frame =
    "/floor-plan.html?" +
    new URLSearchParams({
      project: projectId,
      name: project.name,
      ...(options.walk === "1"
        ? { walk: "1" }
        : options.materials === "1"
          ? { materials: "1" }
          : options["3d"] === "1"
            ? { "3d": "1" }
            : {}),
    }).toString();
  return (
    <section
      style={{ position: "fixed", inset: 0, zIndex: 100, background: "white" }}
    >
      <iframe
        style={{ width: "100%", height: "100dvh", border: 0 }}
        allowFullScreen
        title={project.name + " · 2D and 3D floor plan"}
        src={frame}
      />
    </section>
  );
}
