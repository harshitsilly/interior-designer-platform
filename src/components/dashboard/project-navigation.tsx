export function ProjectNavigation({project}:{project:{id:string;name:string;status:string};view:string}) {
  return <div className="cs-project-nav">
    <header><h1>{project.name}</h1><span>{project.status.replaceAll("_"," ").toLowerCase()}</span></header>
  </div>;
}
