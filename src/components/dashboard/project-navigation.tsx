import Link from "next/link";

const sections = [
  ["", "Overview"],
  ["diary", "Site diary"],
  ["floor-plan", "Floor plan"],
  ["work-orders", "Work orders"],
  ["estimates", "Estimates"],
  ["team", "Team"],
  ["progress-updates", "Site updates"],
  ["money","Expenses & profit"],
  ["payments", "Payments"],
];

export function ProjectNavigation({ project, view }: {
  project: { id: string; name: string; status: string };
  view: string;
}) {
  const base="/contractor/projects/"+encodeURIComponent(project.id);
  return <>
    <Link href="/contractor/projects">← All projects</Link>
    <header><h1>{project.name}</h1><span>{project.status.replace("_"," ")}</span></header>
    <nav className="cs-tabs" aria-label="Project sections">
      {sections.map(([slug,label])=><Link key={slug} href={slug==="money"?"/contractor/money?projectId="+encodeURIComponent(project.id):base+(slug?"/"+slug:"")} aria-current={view===slug?"page":undefined}>{label}</Link>)}
    </nav>
  </>;
}

