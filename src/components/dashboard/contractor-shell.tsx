"use client";
import Link, { useLinkStatus } from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { signOut } from "next-auth/react";
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { House, FolderOpen, Users, Wallet, Menu, LogOut, Building2, X, DraftingCompass, Settings, ChevronDown } from "lucide-react";
import "./contractor.css";

type Project = {id:string; name:string};
type Item = {label:string; href:string; match?:string};
const root="/contractor";
function NavigationStatus() {
  const {pending}=useLinkStatus();
  return pending ? <span className="cs-spinner cs-nav-spinner" role="status" aria-label="Opening page" /> : null;
}

export function ContractorShell({children, projects=[]}:{children:ReactNode;projects?:Project[]}) {
  const path=usePathname(), router=useRouter(), q=useSearchParams();
  const menu=useRef<HTMLDialogElement>(null);
  const match=path.match(/^\/contractor\/projects\/([^/]+)(?:\/([^/]+))?/);
  const segment=path.split("/")[2]||"";
  const scope=match?.[1] || (["money","team"].includes(segment)?q.get("projectId")||"":"");
  const project=projects.find(p=>p.id===scope);
  const selected=project?.id||"";
  const base=selected?root+"/projects/"+encodeURIComponent(selected):"";
  const section=match?.[2]||"";
  const active=match ? (section==="floor-plan"?"design":["estimates","payments"].includes(section)?"finance":["team","attendance"].includes(section)?"team":"projects")
    : ["projects","work-orders","progress-updates","diaries","improvement-requests"].includes(segment)?"projects"
    : segment==="studio"?"design"
    : ["money","estimates","invoices"].includes(segment)?"finance"
    : ["team","labor-assignments","attendance","users"].includes(segment)?"team"
    : segment==="subscription"?"settings":"home";
  const [expanded,setExpanded]=useState<string[]>([active]);
  useEffect(()=>{if(active!=="home")setExpanded([active])},[active]);
  const toggle=(key:string)=>setExpanded(old=>old.includes(key)?[]:[key]);
  const projectLink=(slug:string,global:string)=>base?base+(slug?"/"+slug:""):root+global;
  const groups=[
    {key:"projects",label:"Projects",icon:FolderOpen,items:[
      {label:"All projects",href:root+"/projects"},
      ...(base?[{label:"Project overview",href:base}]:[]),
      {label:"Site work & schedule",href:projectLink("work-orders","/work-orders")},
      ...(base?[{label:"Worker updates",href:base+"/progress-updates"}]:[]),
      {label:"Site diary & bills",href:projectLink("diary","/diaries")},
      {label:"Client requests",href:root+"/improvement-requests"},
    ]},
    {key:"design",label:"Design Studio",icon:DraftingCompass,items:[
      {label:base?"Furniture & materials":"All designs",href:projectLink("floor-plan","/studio")},
      ...(base?[{label:"Play walkthrough",href:base+"/floor-plan?walk=1"},{label:"Inspect & client brief",href:"/survey-demo.html?project="+encodeURIComponent(selected)}]:[]),
    ]},
    {key:"finance",label:"Finance",icon:Wallet,items:[
      {label:"Estimates",href:projectLink("estimates","/estimates")},
      {label:"Expenses & profit",href:root+"/money"+(selected?"?projectId="+encodeURIComponent(selected):"")},
      {label:"Invoices & payments",href:projectLink("payments","/invoices")},
    ]},
    {key:"team",label:"Team",icon:Users,items:[
      {label:"Members & invitations",href:root+"/team"+(selected?"?projectId="+encodeURIComponent(selected):"")},
      {label:"Assign workers",href:root+"/labor-assignments"},
      {label:"Attendance",href:projectLink("team","/attendance")},
    ]},
    {key:"settings",label:"Settings",icon:Settings,items:[{label:"Subscription",href:root+"/subscription"}]},
  ];
  function isCurrent(item:Item) {
    const [pathname,query]=item.href.split("?");
    return pathname===path && (!query || new URLSearchParams(query).get("projectId")===selected)
      || (pathname===root+"/work-orders" && path===root+"/work-orders/manage")
      || (pathname===root+"/attendance" && path===root+"/attendance/register");
  }
  const [switching, startSwitch] = useTransition();
  function switchProject(id:string) {
    const b=root+"/projects/"+encodeURIComponent(id);
    const view=match?section: segment==="studio"?"floor-plan":segment==="diaries"?"diary":segment==="attendance"?"team":segment==="invoices"?"payments":segment;
    if(id){
      if(segment==="money")router.push(root+"/money?projectId="+encodeURIComponent(id));
      else if(segment==="team")router.push(root+"/team?projectId="+encodeURIComponent(id));
      else router.push(b+(["floor-plan","diary","work-orders","progress-updates","estimates","payments","team"].includes(view)?"/"+view:""));
    }else{
      const global:Record<string,string>={"floor-plan":"studio",diary:"diaries",payments:"invoices",team:"attendance"};
      router.push(root+"/"+(match?(global[section]||section||"projects"):segment||"projects"));
    }
  }
  const close=()=>menu.current?.close();
  function navLink(item:Item){
    return <Link key={item.href} target={item.href.split("?")[0].endsWith("/floor-plan")?"_blank":undefined} rel="noopener" className="cs-sub-link" href={item.href} onClick={close} aria-current={isCurrent(item)?"page":undefined}>{item.label}<NavigationStatus/></Link>
  }
  const nav=(
    <>
      <div className="cs-brand"><Building2/> Interior</div>
      <nav className="cs-primary-nav" aria-label="Workspace">
        <Link href={root} className="cs-nav-main" onClick={close} aria-current={active==="home"?"page":undefined}><House size={19}/> Today<NavigationStatus/></Link>
        {groups.map(({key,label,icon:Icon,items})=><div key={key} className="cs-nav-group">
          <button className="cs-nav-main" type="button" aria-expanded={expanded.includes(key)} data-active={active===key?"true":undefined} onClick={()=>toggle(key)}><Icon size={19}/><span>{label}</span><ChevronDown className="cs-chevron" size={16}/></button>
          {expanded.includes(key)&&<div className="cs-subnav">{items.map(navLink)}</div>}
        </div>)}
      </nav>
      <button className="cs-logout" onClick={()=>signOut({callbackUrl:"/"})}><LogOut size={18}/> Sign out</button>
    </>
  );
  const currentLabel=groups.find(g=>g.key===active)?.items.find(isCurrent)?.label||groups.find(g=>g.key===active)?.label||"Today";
  return <main className="cs">
    <aside className="cs-rail">{nav}</aside>
    <div className="cs-body">
      <header className="cs-head">
        <button className="cs-mobile-menu" aria-label="All sections" onClick={()=>menu.current?.showModal()}><Menu size={18}/></button><span className="cs-breadcrumb">{currentLabel}</span>
        {segment!=="subscription"&&<label className="cs-project-picker"><span>Project</span><select id="project-picker" aria-label="Switch project" disabled={switching} value={selected} onChange={e=>{const id=e.target.value;startSwitch(()=>switchProject(id))}}><option value="">All projects</option>{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>}
      </header>
      {(active==="finance"||active==="team"||(active==="projects"&&path!==base))&&<nav className="cs-section-links" aria-label={currentLabel}>{groups.find(g=>g.key===active)?.items.map(navLink)}</nav>}
      <div className="cs-content" inert={switching} aria-busy={switching}>{["progress-updates","invoices","improvement-requests","labor-assignments"].includes(segment)||/\/(manage|register)$/.test(path)?<div className="cs-legacy">{children}</div>:children}</div>
    </div>
    <nav className="cs-bottom" aria-label="Quick access">
      <Link href={root} aria-current={active==="home"?"page":undefined}><House size={19}/> Today</Link>
      <Link href={base||root+"/projects"} aria-current={active==="projects"?"page":undefined}><FolderOpen size={19}/> Projects</Link>
      <Link href={projectLink("floor-plan","/studio")} aria-current={active==="design"?"page":undefined}><DraftingCompass size={19}/> Studio</Link>
      <Link href={root+"/money"+(selected?"?projectId="+encodeURIComponent(selected):"")} aria-current={active==="finance"?"page":undefined}><Wallet size={19}/> Finance</Link>
      <Link href={root+"/team"+(selected?"?projectId="+encodeURIComponent(selected):"")} aria-current={active==="team"?"page":undefined}><Users size={19}/> Team</Link>
    </nav>
    <dialog className="cs-menu" ref={menu} aria-label="All sections">
      <button className="float-right" aria-label="Close menu" onClick={close}><X/></button>{nav}
    </dialog>
  </main>
}
