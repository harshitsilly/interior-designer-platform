import { notFound } from "next/navigation";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

export default async function ProjectFloorPlan({params}: {params: Promise<{projectId:string}>}) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const {projectId}=await params;
  const project=await prisma.project.findFirst({where:{id:projectId,contractorId:user.id},select:{id:true,name:true,status:true}});
  if(!project)notFound();
  const frame="/floor-plan.html?"+new URLSearchParams({project:projectId,name:project.name}).toString();
  return <section style={{position:"fixed",inset:0,zIndex:100,background:"white"}}>
    <iframe style={{width:"100%",height:"100dvh",border:0}} allowFullScreen title={project.name+" · 2D and 3D floor plan"} src={frame}/>
  </section>;
}
