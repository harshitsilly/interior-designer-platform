"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { StudioBrand } from "@/components/dashboard/studio-brand";

type Role = "contractor" | "labour" | "client";
type Demo = { attendance:"none"|"in"|"out"; report:string; approval:"Pending"|"Approved"|"Changes requested" };
const initial:Demo={attendance:"none",report:"",approval:"Pending"};
const key="interior-role-demo-v1";
const roles=[["contractor","Contractor"],["labour","Labour / Worker"],["client","Client"]] as const;
const button="inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-950 px-4 py-2 font-semibold text-white hover:bg-emerald-800 disabled:opacity-50";
const linkStyle="inline-flex min-h-11 items-center rounded-lg border border-emerald-900/20 bg-white px-4 py-2 font-medium hover:bg-emerald-50";

export function DemoWorkspace({role}:{role:Role}){
  const [data,setData]=useState<Demo>(initial);
  const [ready,setReady]=useState(false);
  const [amount,setAmount]=useState("");
  const [status,setStatus]=useState("In progress");
  const [notice,setNotice]=useState("");
  useEffect(()=>{
    try{const stored=sessionStorage.getItem(key);if(stored)setData(JSON.parse(stored));}catch{}
    setReady(true);
  },[]);
  function update(change:Partial<Demo>,message:string){
    const next={...data,...change};
    setData(next);setNotice(message);
    try{sessionStorage.setItem(key,JSON.stringify(next));}catch{}
  }
  const name=roles.find(([id])=>id===role)?.[1];
  return <main className="min-h-screen bg-stone-50 text-emerald-950">
    <header className="bg-emerald-950 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
        <StudioBrand /><Link className="text-sm underline underline-offset-4" href="/?signin=1">Account sign-in</Link>
      </div>
    </header>
    <div className="mx-auto max-w-6xl space-y-6 px-5 py-7">
      <nav aria-label="Demo role" className="flex flex-wrap gap-2">
        {roles.map(([id,label])=><Link key={id} href={"/demo?role="+id} aria-current={id===role?"page":undefined}
          className={id===role?button:linkStyle}>{label}</Link>)}
      </nav>
      <section className="rounded-2xl border border-emerald-900/10 bg-white p-5 md:p-7">
        <p className="text-sm font-semibold text-emerald-800">Demo · Sample project</p>
        <h1 className="mt-1 font-serif text-3xl md:text-4xl">{name} workspace</h1>
        <p className="mt-2 text-stone-600">4 BHK renovation · Noida Sector 150</p>
      </section>
      {notice&&<p role="status" className="rounded-lg bg-emerald-100 px-4 py-3">{notice}</p>}
      <div className="grid gap-5 md:grid-cols-2">
        {role==="contractor"&&<>
          <section className="rounded-2xl border border-emerald-900/10 bg-white p-5">
            <h2 className="font-serif text-2xl">Design and estimate</h2>
            <p className="mt-2 text-stone-600">Try the kitchen layout and room-wise estimate for the sample project.</p>
            <div className="mt-4 flex flex-wrap gap-2"><a href="/survey-demo.html" className={button}>Try site capture</a><a href="/floor-plan.html" className={linkStyle}>Open 2D &amp; 3D planner</a><Link className={linkStyle} href="/estimate-demo">Open estimate</Link></div>
            <p className="mt-4 text-sm">Client design decision · {data.approval}</p>
          </section>
          <UpdateCard data={data} />
        </>}
        {role==="labour"&&<>
          <section className="space-y-4 rounded-2xl border border-emerald-900/10 bg-white p-5">
            <div><h2 className="font-serif text-2xl" lang="hi">आज का काम</h2><p className="mt-1 text-stone-600">Kitchen cabinet doors</p></div>
            {!ready?<p role="status">Opening demo…</p>:data.attendance==="none"?<button className={button} onClick={()=>update({attendance:"in"},"Attendance recorded")}>हाज़िरी लगाएं · Check in</button>:data.attendance==="out"?<p>दिन का काम दर्ज है · Checked out</p>:<form className="space-y-3" onSubmit={event=>{
              event.preventDefault();
              update({report:`Kitchen cabinet doors · ${amount} fitted · ${status}`},"Update sent to the demo client");
            }}>
              <label className="block">आज कितने दरवाज़े लगाए?
                <input type="number" min="0" max="200" required value={amount} onChange={event=>setAmount(event.target.value)} className="mt-1 block min-h-11 w-full rounded-lg border p-2" />
              </label>
              <label className="block">काम की स्थिति
                <select className="mt-1 block min-h-11 w-full rounded-lg border p-2" value={status} onChange={event=>setStatus(event.target.value)}>
                  <option value="In progress">काम चल रहा है</option><option value="Work paused">काम रुका है</option><option value="Complete">काम पूरा हुआ</option>
                </select>
              </label>
              <div className="flex flex-wrap gap-2">
                <button className={button}>अपडेट भेजें</button>
                <button type="button" className={linkStyle} onClick={()=>update({attendance:"out"},"Checked out")}>दिन पूरा करें</button>
              </div>
            </form>}
          </section>
          <UpdateCard data={data} />
        </>}
        {role==="client"&&<>
          <section className="rounded-2xl border border-emerald-900/10 bg-white p-5">
            <h2 className="font-serif text-2xl">Kitchen design review</h2>
            <p className="mt-2 text-stone-600">Cabinet layout and finish schedule · Revision 1</p>
            <p className="mt-4 font-semibold">Design decision · {data.approval}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className={button} disabled={!ready} onClick={()=>update({approval:"Approved"},"Design approved in the demo")}>Approve design</button>
              <button className={linkStyle} disabled={!ready} onClick={()=>update({approval:"Changes requested"},"Change request added to the demo")}>Request changes</button>
            </div>
          </section>
          <UpdateCard data={data} />
        </>}
      </div>
    </div>
  </main>;
}
function UpdateCard({data}:{data:Demo}){
  return <section className="rounded-2xl border border-emerald-900/10 bg-white p-5">
    <h2 className="font-serif text-2xl">Latest site update</h2>
    <p className="mt-3 border-l-2 border-emerald-700 pl-3 text-stone-700">{data.report||"No worker report today. Switch to the Labour / Worker demo to send one."}</p>
  </section>;
}
