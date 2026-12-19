import {z} from "zod";
const date=z.string().regex(/^20\d\d-\d\d-\d\d$/).refine(d=>Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d);
export const programme=z.object({
 start:date, revision:z.number().int().nonnegative(), sundays:z.boolean(),
 steps:z.array(z.object({name:z.string().trim().min(1).max(90),days:z.number().int().min(0).max(180),gap:z.number().int().min(-90).max(180),done:z.boolean()})).min(1).max(50),
 finishes:z.array(z.object({room:z.string().trim().min(1).max(80),brand:z.string().max(80),kind:z.string().max(80),spec:z.string().trim().min(1).max(180),approved:z.boolean()})).max(200)
});
export type Programme=z.infer<typeof programme>;
export function firstPlan(start:string,revision:number):Programme{
 const rows:[string,number][]=[
 ["Survey, approvals & site protection",2],["Civil work & demolition",5],["Plumbing & electrical rough-in",4],["Waterproofing & testing",5],["Tiles & flooring",5],["Ceiling & electrical points",4],["Carpentry, kitchen & wardrobes",12],["Wall repairs, putty & primer",4],["Laminates, counters & hardware",5],["First paint coat",2],["Bathroom & kitchen fittings",3],["Final paint coats",3],["Wallpaper & wall finishes",2],["Lights, switches & appliances",2],["Snag list & paint touch-ups",2],["Cleaning & client handover",1]];
 return {start,revision,sundays:false,steps:rows.map(([name,days])=>({name,days,gap:0,done:false})),finishes:[]}
}
export function timeline(p:Programme){
 const day=(n:number)=>new Date(n*86400000).toISOString().slice(0,10);
 const base=Date.parse(p.start)/86400000;
 const work=(n:number)=>!p.sundays&&new Date(n*86400000).getUTCDay()===0?n+1:n;
 let cursor=base;
 return p.steps.map((s,i)=>{
 if(!s.days)return {...s,i,from:"",to:""};
 const start=work(Math.max(base,cursor+s.gap));let end=start;
 for(let j=1;j<s.days;j++)end=work(end+1);
 cursor=Math.max(cursor,end+1);return {...s,i,from:day(start),to:day(end)}
 });
}