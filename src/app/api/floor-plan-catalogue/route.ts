import {canDesign} from "@/lib/plan-access";
import { prisma } from "@/lib/prisma";
import { requireSessionUser,jsonError,jsonOk } from "@/app/api/_utils";
import {inspectionSchema} from "@/lib/inspection";
export async function GET(req:Request){
 const s=await requireSessionUser();if(!s.ok)return s.response;if(s.user.role!=="CONTRACTOR")return jsonError("Forbidden",403);
  if(!await canDesign(s.user.id))return jsonError("Professional or AI Studio access required.",403);
 const p=new URL(req.url).searchParams,society=(p.get("society")||"").trim().slice(0,160),bhk=p.get("bhk")||"";
 if(!society||!["1","2","3","4","5","Other"].includes(bhk))return jsonOk({items:[]});
 const label="Flat type: "+bhk+" BHK";
 const rows=await prisma.$queryRaw<{draft:unknown;name:string}[]>`
 SELECT i.draft,p.name FROM interior_ops.project_inspections i JOIN "Project" p ON p.id=i.project_id
 WHERE p."contractorId"=${s.user.id} AND lower(split_part(p.description,chr(10),1))=lower(${society}) AND split_part(p.description,chr(10),2)=${label}
 ORDER BY i.updated_at DESC LIMIT 8`;
 const items=rows.flatMap(row=>{
  const parsed=inspectionSchema.safeParse(row.draft);if(!parsed.success||parsed.data.source==="sample")return [];
  const draft=parsed.data;
  return [{label:row.name.slice(0,140),draft:{source:"reference",summary:"Saved layout from this workspace. Confirm tower, unit variant and site dimensions before use.",brief:"",cautions:["This is a previous project's room geometry. Confirm the variant, exact dimensions and openings before reuse."],rooms:draft.rooms.map(({surfaces,items,notes,...r})=>({...r,items:[],notes:""}))}}];
 });
 return jsonOk({items});
}