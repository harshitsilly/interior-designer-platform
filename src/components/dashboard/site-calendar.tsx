"use client";
import {useEffect,useState} from "react";
import {timeline,programme,type Programme} from "@/lib/programme";
import {SiteAction} from "./site-actions";
import "./site-calendar.css";
type Source={brand:string;url:string;kind:string};
type LinkRow={brand:string;links:string[];success_at:string};
const label=(day:string)=>day?new Date(day).toLocaleDateString("en-IN",{timeZone:"UTC",day:"numeric",month:"short",year:"2-digit"}):"Skipped";
export function SiteCalendar({id}:{id:string}){
 const [month,monthTo]=useState(""),[focus,focusOn]=useState("");
 const api="/api/projects/"+encodeURIComponent(id)+"/programme";
 const [plan,set]=useState<Programme|null>(null),[sources,setSources]=useState<Source[]>([]),[links,setLinks]=useState<LinkRow[]>([]);
 const [busy,lock]=useState(false),[message,say]=useState("Loading calendar…"),[mode,choose]=useState("Calendar"),[kind,filter]=useState("Laminate"),[brand,select]=useState("");
 useEffect(()=>{let live=true;fetch(api,{cache:"no-store"}).then(async r=>{
 if(!r.ok)throw Error();const {data}=await r.json();if(!live)return;
 set(programme.parse(data.plan));setSources(data.sources);setLinks(data.links);say("Review suggested dates before assigning work.");
 }).catch(()=>{if(live)say("Unable to load calendar. Reload the page.")});return()=>{live=false}},[api]);
 if(!plan)return <p role="status">{message}</p>;
 const p=plan,rows=timeline(p),finish=rows.reduce((v,s)=>v>s.to?v:s.to,"");
 const change=(patch:Partial<Programme>)=>{set({...p,...patch});say("Unsaved changes")};
 const update=(i:number,patch:Partial<Programme["steps"][number]>)=>change({steps:p.steps.map((s,k)=>k===i?{...s,...patch}:s)});
 async function save(){
 if(!programme.safeParse(p).success){say("Check dates, names and quantities.");return}
 lock(true);try{
 const res=await fetch(api,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)}),j=await res.json();
 if(!res.ok)throw Error(j.error||"Unable to save");
 set({...p,revision:j.data.revision});say("Calendar and finishes saved");
 }catch(e){say(e instanceof Error?e.message:"Check connection")}finally{lock(false)}
 }
 const current=month||p.start.slice(0,7),date=new Date(current+"-01T00:00:00Z");
 const move=(n:number)=>{date.setUTCMonth(date.getUTCMonth()+n);monthTo(date.toISOString().slice(0,7));focusOn("")};
 const length=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate();
 const onDate=(d:string)=>rows.filter(r=>r.from&&r.from<=d&&r.to>=d&&(p.sundays||new Date(d).getUTCDay()!==0));
 return <article className="site-calendar" id="calendar">
 <header><div><h2>Site calendar</h2><p>{rows.filter(r=>r.days&&r.done).length} of {rows.filter(r=>r.days).length} stages done · Target {label(finish)}</p></div>
 <button className="cs-btn" disabled={busy} onClick={save}>Save plan</button></header>
 <div role="status" aria-live="polite">{message}</div>
 <fieldset disabled={busy}>
 <div className="sc-actions">{["Calendar","Materials"].map(x=><button key={x} aria-pressed={mode===x} onClick={()=>choose(x)}>{x}</button>)}</div>
 {mode==="Calendar"?<>
 <p className="in-context" aria-live="polite">{focus?label(focus)+" · "+(onDate(focus).map(x=>x.name).join(" + ")||"No planned work"):"Select a date for the day’s work."}</p>
 <details className="in-settings"><summary>Edit schedule</summary>
 <div className="sc-actions"><label>Start <input type="date" value={p.start} onChange={e=>{if(/^20\d{2}-/.test(e.target.value)){change({start:e.target.value});monthTo("");focusOn("")}}}/></label>
 <label><input type="checkbox" checked={p.sundays} onChange={e=>change({sundays:e.target.checked})}/> Work Sundays</label></div>
 <p>Set days to 0 to skip a stage. A negative gap overlaps trades. Check drying times and society rules. Existing work orders keep their dates.</p></details>
 <div className="sc-actions"><button aria-label="Previous month" onClick={()=>move(-1)}>‹</button><strong>{date.toLocaleString("en-IN",{month:"long",year:"numeric",timeZone:"UTC"})}</strong><button aria-label="Next month" onClick={()=>move(1)}>›</button></div>
 <div className="sc-month">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(x=><small key={x}>{x}</small>)}{Array.from({length},(_,n)=>{
 const d=current+"-"+String(n+1).padStart(2,"0"),stages=onDate(d);
 return <button key={d} style={n?{}:{gridColumn:((date.getUTCDay()+6)%7)+1}} data-work={!!stages.length} aria-pressed={focus===d} title={stages.map(x=>x.name).join(", ")} onClick={()=>focusOn(d)}>{n+1}<span>{stages[0]?.name}</span></button>
 })}</div>
 <details className="in-stages"><summary>Review all stages ({rows.length})</summary><div className="sc-list">{rows.map(r=><details key={r.i}><summary>{r.done?"✓ ":""}{r.name} <small>{label(r.from)}{r.days>1?" – "+label(r.to):""}</small></summary>
 <div className="sc-actions"><label>Stage<input maxLength={90} value={r.name} onChange={e=>update(r.i,{name:e.target.value})}/></label>
 <label>Work days<input type="number" min={0} max={180} value={r.days} onChange={e=>update(r.i,{days:Math.min(180,Math.max(0,Math.round(+e.target.value)))})}/></label>
 <label>Gap in days<input type="number" min={-90} max={180} defaultValue={r.gap} onBlur={e=>{const gap=Math.min(180,Math.max(-90,Math.round(+e.target.value)));e.target.value=String(gap);update(r.i,{gap})}}/></label>
 <label><input type="checkbox" checked={r.done} onChange={e=>update(r.i,{done:e.target.checked})}/> Done</label>
 {r.from&&!r.done&&<SiteAction key={r.name+r.from} kind="New work order" site={id} plannedDay={r.from} workTitle={r.name}/>}</div>
 </details>)}</div>
 <button disabled={p.steps.length>=50} onClick={()=>change({steps:[...p.steps,{name:"Additional work",days:1,done:false,gap:0}]})}>+ Add stage</button></details>
 </>:<>
 <div className="sc-actions">{["Laminate","Paint","Wallpaper","Hardware","Tiles","Lighting","Other"].map(k=><button key={k} aria-pressed={k===kind} onClick={()=>{filter(k);select("")}}>{k}</button>)}</div>
 <div className="sc-brands">{sources.filter(b=>b.kind===kind).map(b=>{
 const row=links.find(l=>l.brand===b.brand);
 return <div key={b.brand}><button aria-pressed={brand===b.brand} onClick={()=>select(b.brand)}>{b.brand}</button> <a href={b.url} target="_blank" rel="noreferrer">Catalogue ↗</a>
 {row?.links?.length?<details><summary>Manufacturer links · {label(row.success_at)}</summary>{row.links.map(link=><a key={link} href={link} target="_blank" rel="noreferrer">{link.split("/").filter(Boolean).pop()?.replaceAll("-"," ")} ↗</a>)}</details>:null}</div>})}</div>
 <form key={kind} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const room=String(f.get("room")).trim(),spec=String(f.get("spec")).trim();if(!room||!spec)return;change({finishes:[...p.finishes,{room,brand,kind,spec,approved:false}]});e.currentTarget.reset()}}>
 <div className="sc-actions"><label>Room<input required name="room" maxLength={80} placeholder="Kitchen"/></label><label>Brand / range<input value={brand} maxLength={80} onChange={e=>select(e.target.value)}/></label>
 <label>Finish & code<input list="sc-finishes" name="spec" maxLength={180} required placeholder={kind==="Paint"?"Matt emulsion · shade code":"Finish, thickness, reference"}/></label><datalist id="sc-finishes">{(kind==="Paint"?["Primer","Interior matt emulsion","Washable emulsion","Soft sheen","Satin enamel","Texture finish","Ceiling white","Exterior emulsion"]:kind==="Laminate"?["Suede","High gloss","Anti-fingerprint matt","Wood grain","Textured","Fluted"]:[]).map(x=><option key={x} value={x}/>)}</datalist><button className="cs-btn" disabled={p.finishes.length>=200}>Add selection</button></div></form>
 {p.finishes.map((f,i)=><div className="sc-actions" key={i}><b>{f.room} · {f.kind}</b>{f.brand} {f.spec}<label><input type="checkbox" checked={f.approved} onChange={e=>change({finishes:p.finishes.map((item,n)=>n===i?{...item,approved:e.target.checked}:item)})}/> Sample checked</label><button onClick={()=>change({finishes:p.finishes.filter((_,n)=>n!==i)})}>Remove</button></div>)}
 </>}
 </fieldset></article>
}