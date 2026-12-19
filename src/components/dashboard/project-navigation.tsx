import Link from "next/link";
export function ProjectNavigation({project}:{project:{id:string;name:string;status:string};view:string}) {
  return <div className="cs-project-nav">
    <Link className="cs-back" href="/contractor/projects">← All projects</Link>
    <header><h1>{project.name}</h1><span>{project.status.replaceAll("_"," ").toLowerCase()}</span></header>
  </div>;
}
