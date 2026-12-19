import {prisma} from "@/lib/prisma";
import {sources} from "@/lib/materials";
export const maxDuration=45;
export const dynamic="force-dynamic";
export async function GET(req:Request){
 const secret=process.env.CRON_SECRET;
 if(secret?req.headers.get("authorization")!=="Bearer "+secret:req.headers.get("user-agent")!=="vercel-cron/1.0")return new Response("Forbidden",{status:403});
 const results=await Promise.all(sources.map(async ({brand,url})=>{
 const lock=await prisma.$executeRaw`INSERT INTO interior_ops.catalogue_sources(brand,checked_at) VALUES(${brand},now()) ON CONFLICT(brand) DO UPDATE SET checked_at=now() WHERE catalogue_sources.checked_at<now()-interval '24 hours'`;
 if(!lock)return "recent";
 try{
 const r=await fetch(url,{cache:"no-store",redirect:"error",signal:AbortSignal.timeout(12000)});
 if(!r.ok)return "unavailable";
 const links=new Set<string>();
 if(r.headers.get("content-type")?.includes("text/html")){
 const html=(await r.text()).slice(0,2500000);
 for(const m of html.matchAll(/href\s*=\s*["']([^"'<>\s]{1,400})["']/gi)){
 let u;try{u=new URL(m[1],url)}catch{continue}
 if(u.origin!==new URL(url).origin||u.search||u.username||u.password||!/(laminat|catalog|brochure|interior-wall|emulsion|royale|velvet-touch|silk-|\.pdf$)/i.test(u.pathname))continue;
 if(u.href!==url)links.add(u.origin+u.pathname);
 if(links.size>=16)break;
 }
 }else if(!r.headers.get("content-type")?.includes("pdf"))return "unavailable";
 if(!links.size)return "no listings";
 await prisma.$executeRaw`UPDATE interior_ops.catalogue_sources SET links=${JSON.stringify([...links])}::jsonb,success_at=now() WHERE brand=${brand}`;
 return "updated";
 }catch{return "unavailable"}
 }));
 return Response.json({results});
}