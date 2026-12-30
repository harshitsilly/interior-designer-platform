import {canDesign} from "@/lib/plan-access";
import {prisma} from "@/lib/prisma";
import {requireSessionUser,jsonError,jsonOk,apiErrorResponse} from "@/app/api/_utils";
import {programme,firstPlan} from "@/lib/programme";
import {indiaDay} from "@/lib/daily";
import {sources} from "@/lib/materials";
type Context={params:Promise<{projectId:string}>};
async function handle(req:Request,ctx:Context){
 const s=await requireSessionUser();if(!s.ok)return s.response;
 if(s.user.role!=="CONTRACTOR")return jsonError("Forbidden",403);
  if(!await canDesign(s.user.id))return jsonError("Professional or AI Studio access required.",403);
 const {projectId:id}=await ctx.params,owner=s.user.id;
 try{
 if(req.method==="GET"){
 const [row]=await prisma.$queryRaw<{start:string|null;revision:number|null;plan:unknown;createdAt:Date;status:string}[]>`SELECT p."createdAt",p.status::text,to_char(a.start_day,'YYYY-MM-DD') AS start,a.plan,a.revision FROM public."Project" p LEFT JOIN interior_ops.project_programmes a ON a.project_id=p.id WHERE p.id=${id} AND p."contractorId"=${owner}`;
 if(!row)return jsonError("Project unavailable",404);
 const data=programme.safeParse(row.plan);
 const links=await prisma.$queryRaw<{brand:string;links:string[];success_at:Date|null}[]>`SELECT brand,links,success_at FROM interior_ops.catalogue_sources`;
 return jsonOk({plan:data.success?{...data.data,revision:row.revision}:firstPlan(row.start||indiaDay(row.status==="PLANNING"?new Date():row.createdAt),row.revision||0),sources,links});
 }
 const b=programme.parse(await req.json()),payload=JSON.stringify(b);
 const rows=b.revision===0?await prisma.$queryRaw<{revision:number}[]>`INSERT INTO interior_ops.project_programmes(project_id,start_day,plan) SELECT p.id,${b.start}::date,${payload}::jsonb FROM public."Project" p WHERE p.id=${id} AND p."contractorId"=${owner} ON CONFLICT DO NOTHING RETURNING revision`:
 await prisma.$queryRaw<{revision:number}[]>`UPDATE interior_ops.project_programmes a SET plan=${payload}::jsonb,start_day=${b.start}::date,updated_at=now(),revision=revision+1 FROM public."Project" p WHERE a.project_id=p.id AND p.id=${id} AND p."contractorId"=${owner} AND a.revision=${b.revision} RETURNING a.revision`;
 return rows.length?jsonOk(rows[0]):jsonError("Plan changed. Reload before saving.",409);
 }catch(e){return apiErrorResponse(e)}
}
export const GET=handle;
export const PUT=handle;