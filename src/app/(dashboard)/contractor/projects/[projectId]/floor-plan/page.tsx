import { ProjectNavigation } from "@/components/dashboard/project-navigation";
import { notFound } from "next/navigation";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

export default async function ProjectFloorPlan({params}: {params: Promise<{projectId:string}>}) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const {projectId}=await params;
  const project=await prisma.project.findFirst({where:{id:projectId,contractorId:user.id},select:{id:true,name:true,status:true}});
  if(!project)notFound();
  const frame="/floor-plan.html?"+new URLSearchParams({project:projectId,name:project.name}).toString();
  return <section className="floor-plan-page">
    <ProjectNavigation project={project} view="floor-plan" />
    <div className="floor-plan-heading">
      <a href={frame} target="_blank" rel="noreferrer">Open full screen ↗</a>
    </div>
    <iframe title={project.name+" · 2D and 3D floor plan"} src={frame}/>
  </section>;
}
