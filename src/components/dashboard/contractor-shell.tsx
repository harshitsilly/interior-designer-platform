"use client";
import Link, { useLinkStatus } from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { signOut } from "next-auth/react";
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { House, FolderOpen, ClipboardList, FileText, Users, Wallet, UserPlus, Plus, Menu, LogOut, Building2, X, DraftingCompass, Settings, Camera, ChevronDown } from "lucide-react";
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
  const menu=useRef<HTMLDialogElement>(null), add=useRef<HTMLDialogElement>(null);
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
    {key:"projects",label:"Flats & projects",icon:FolderOpen,items:[
      {label:"All flats",href:root+"/projects"},
      ...(base?[{label:"Project overview",href:base}]:[]),
      {label:"Site work & schedule",href:projectLink("work-orders","/work-orders")},
      ...(base?[{label:"Worker updates",href:base+"/progress-updates"}]:[]),
      {label:"Site diary & bills",href:projectLink("diary","/diaries")},
      {label:"Client requests",href:root+"/improvement-requests"},
    ]},
    {key:"design",label:"Design studio",icon:DraftingCompass,items:[
      {label:base?"Furniture & materials":"All designs",href:projectLink("floor-plan","/studio")},
      ...(base?[{label:"Inspect & client brief",href:"/survey-demo.html?project="+encodeURIComponent(selected)}]:[{label:"Material catalogue",href:"/floor-plan.html?materials=1"}]),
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
  const actions=active==="finance"?[
    [root+"/money"+(selected?"?projectId="+encodeURIComponent(selected):""),"Expense or receipt",Wallet],
    [projectLink("estimates","/estimates")+"?create=1","New estimate",FileText],
  ] as const:active==="team"?[[root+"/team"+(selected?"?projectId="+encodeURIComponent(selected):""),"Invite team member",UserPlus]] as const:active==="projects"&&selected?[
    [projectLink("diary","/diaries"),"Scan bill or add diary entry",Camera],
    [projectLink("work-orders","/work-orders")+"?create=1","New work order",ClipboardList],
  ] as const:[[root+"/projects?create=1","New flat",FolderOpen]] as const;
  const close=()=>menu.current?.close();
  function navLink(item:Item){
    return <Link key={item.href} target={item.href.endsWith("/floor-plan")?"_blank":undefined} rel="noopener" className="cs-sub-link" href={item.href} onClick={close} aria-current={isCurrent(item)?"page":undefined}>{item.label}<NavigationStatus/></Link>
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
        <span className="cs-breadcrumb">{currentLabel}</span>
        <label className="cs-project-picker"><span>Project</span><select id="project-picker" aria-label="Switch project" disabled={switching} value={selected} onChange={e=>{const id=e.target.value;startSwitch(()=>switchProject(id))}}><option value="">All projects</option>{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        {!(segment==="projects"&&!selected||segment==="studio"||segment==="money")&&(actions.length===1?<Link className="cs-btn" href={actions[0][0]}><Plus size={17}/> {actions[0][1]}</Link>:<button onClick={()=>add.current?.showModal()}><Plus size={17}/> {active==="finance"?"Add finance entry":"Add site entry"}</button>)}
      </header>
      <div className="cs-content" inert={switching} aria-busy={switching}>{["progress-updates","invoices","improvement-requests","labor-assignments"].includes(segment)||/\/(manage|register)$/.test(path)?<div className="cs-legacy">{children}</div>:children}</div>
    </div>
    <nav className="cs-bottom" aria-label="Quick access">
      <Link href={root} aria-current={active==="home"?"page":undefined}><House size={19}/> Today</Link>
      <Link href={root+"/projects"} aria-current={active==="projects"?"page":undefined}><FolderOpen size={19}/> Projects</Link>
      {segment==="money" ? (selected ? <a href="#add-entry"><Plus/> Add</a> : <button onClick={()=>{const el=document.getElementById("project-picker") as HTMLSelectElement | null;el?.focus();try{el?.showPicker?.()}catch{}}}><FolderOpen/> Project</button>) : actions.length===1?<Link href={actions[0][0]}><Plus/> Add</Link>:<button onClick={()=>add.current?.showModal()}><Plus/> Add</button>}
      <Link href={root+"/money"+(selected?"?projectId="+encodeURIComponent(selected):"")} aria-current={active==="finance"?"page":undefined}><Wallet size={19}/> Finance</Link>
      <button onClick={()=>menu.current?.showModal()} aria-haspopup="dialog"><Menu size={19}/> More</button>
    </nav>
    <dialog className="cs-menu" ref={menu} aria-label="All sections">
      <button className="float-right" aria-label="Close menu" onClick={close}><X/></button>{nav}
    </dialog>
    <dialog className="cs-modal" ref={add} aria-label="Create"><button className="float-right" aria-label="Close" onClick={()=>add.current?.close()}><X/></button><h2>Create</h2>{actions.map(([href,label,Icon])=><Link key={href} href={href} onClick={()=>add.current?.close()}><Icon size={18}/>{label}</Link>)}</dialog>
  </main>
}
