import Link from "next/link";
import { notFound } from "next/navigation";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

export default async function ProjectFloorPlan({params}: {params: Promise<{projectId:string}>}) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const {projectId}=await params;
  const project=await prisma.project.findFirst({where:{id:projectId,contractorId:user.id},select:{name:true}});
  if(!project)notFound();
  const projectPath="/contractor/projects/"+encodeURIComponent(projectId);
  const frame="/floor-plan.html?"+new URLSearchParams({project:projectId,name:project.name}).toString();
  return <section className="floor-plan-page">
    <div className="floor-plan-heading">
      <Link href={projectPath}>← {project.name}</Link>
      <a href={frame} target="_blank" rel="noreferrer">Open full screen ↗</a>
    </div>
    <iframe title={project.name+" · 2D and 3D floor plan"} src={frame}/>
  </section>;
}
