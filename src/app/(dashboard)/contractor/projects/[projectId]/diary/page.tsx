import {canDesign} from "@/lib/plan-access";
import { notFound } from "next/navigation";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";
import { ProjectNavigation } from "@/components/dashboard/project-navigation";
import Diary from "./diary";
export default async function Page({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const { projectId } = await params;
  const project = await prisma.project.findFirst({
    where: { id: projectId, contractorId: user.id },
    select: { id: true, name: true, status: true },
  });
  if (!project) notFound();
  return (
    <>
      <ProjectNavigation project={project} view="diary" />
      <Diary ai={await canDesign(user.id)} key={project.id} id={project.id} />
    </>
  );
}
