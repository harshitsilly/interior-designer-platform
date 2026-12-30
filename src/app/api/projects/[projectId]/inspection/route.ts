import {canDesign} from "@/lib/plan-access";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireSessionUser, jsonOk, jsonError, apiErrorResponse } from "@/app/api/_utils";
import { inspectionSchema, type Inspection } from "@/lib/inspection";
type Context={params:Promise<{projectId:string}>};
type Row={draft:Inspection|null;version:number|null};
export async function GET(_req:Request,{params}:Context){
 const s=await requireSessionUser();if(!s.ok)return s.response;if(s.user.role!=="CONTRACTOR")return jsonError("Forbidden",403);
  if(!await canDesign(s.user.id))return jsonError("Professional or AI Studio access required.",403);
 try{const {projectId}=await params;const [r]=await prisma.$queryRaw<Row[]>`SELECT i.draft,i.version FROM public."Project" p LEFT JOIN interior_ops.project_inspections i ON i.project_id=p.id WHERE p.id=${projectId} AND p."contractorId"=${s.user.id}`;return r?jsonOk({draft:r.draft,version:r.version??0}):jsonError("Project not found",404);}catch(e){return apiErrorResponse(e);}
}
export async function PUT(req:Request,{params}:Context){
 const s=await requireSessionUser();if(!s.ok)return s.response;if(s.user.role!=="CONTRACTOR"||req.headers.get("origin")!=="https://interior-designer-platform.vercel.app")return jsonError("Forbidden",403);
  if(!await canDesign(s.user.id))return jsonError("Professional or AI Studio access required.",403);
 try{const {projectId}=await params;const body=z.object({draft:inspectionSchema,version:z.number().int().min(0).max(1000000000)}).strict().parse(await req.json());const payload=JSON.stringify(body.draft);
 const saved=body.version===0?await prisma.$queryRaw<Row[]>`INSERT INTO interior_ops.project_inspections(project_id,draft) SELECT p.id,${payload}::jsonb FROM public."Project" p WHERE p.id=${projectId} AND p."contractorId"=${s.user.id} ON CONFLICT(project_id) DO NOTHING RETURNING draft,version`:await prisma.$queryRaw<Row[]>`UPDATE interior_ops.project_inspections i SET draft=${payload}::jsonb,version=i.version+1,updated_at=now() FROM public."Project" p WHERE i.project_id=p.id AND p.id=${projectId} AND p."contractorId"=${s.user.id} AND i.version=${body.version} RETURNING i.draft,i.version`;
 return saved[0]?jsonOk(saved[0]):jsonError("Plan changed or unavailable. Reload before saving.",409);
 }catch(e){return apiErrorResponse(e);}
}
