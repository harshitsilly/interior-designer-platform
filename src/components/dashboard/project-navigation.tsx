import Link from "next/link";
const groups = [
  { label:"Overview", slug:"", views:[""], links:[] },
  { label:"Design", slug:"floor-plan", views:["floor-plan"], links:[] },
  { label:"Site", slug:"work-orders", views:["work-orders","progress-updates","diary"], links:[["work-orders","Work orders"],["progress-updates","Site updates"],["diary","Diary & bills"]] },
  { label:"Team", slug:"team", views:["team","attendance"], links:[] },
  { label:"Finance", slug:"estimates", views:["estimates","money","payments"], links:[["estimates","Estimates"],["money","Expenses & profit"],["payments","Invoices & payments"]] },
];
export function ProjectNavigation({ project, view }: {
  project: { id: string; name: string; status: string };
  view: string;
}) {
  const base = "/contractor/projects/" + encodeURIComponent(project.id);
  const active = groups.find(group => group.views.includes(view)) || groups[0];
  const href = (slug:string) => slug === "money" ? "/contractor/money?projectId=" + encodeURIComponent(project.id) : base + (slug ? "/" + slug : "");
  return <div className="cs-project-nav">
    <Link className="cs-back" href="/contractor/projects">← All projects</Link>
    <header><h1>{project.name}</h1><span>{project.status.replaceAll("_"," ").toLowerCase()}</span></header>
    <nav className="cs-tabs" aria-label="Project sections">
      {groups.map(group=><Link key={group.slug} href={href(group.slug)} aria-current={active===group?"page":undefined}>{group.label}</Link>)}
    </nav>
    {active.links.length > 0 && <nav className="cs-project-subtabs" aria-label={active.label + " tools"}>{active.links.map(([slug,label])=><Link key={slug} href={href(slug)} aria-current={view===slug?"page":undefined}>{label}</Link>)}</nav>}
  </div>;
}