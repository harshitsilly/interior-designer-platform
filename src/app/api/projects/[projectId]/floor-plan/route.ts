import {canDesign} from "@/lib/plan-access";
import { z } from "zod";
import { furnitureTypes, appearance, surfacesSchema, outlineSchema, validOutline, fitsOutline } from "@/lib/inspection";
import { prisma } from "@/lib/prisma";
import { apiErrorResponse,jsonError,jsonOk,requireSessionUser } from "@/app/api/_utils";

const item=z.object({
  id:z.number().int().positive().max(1000000),
  type:z.enum(furnitureTypes),
  x:z.number().int().min(0).max(10000),
  y:z.number().int().min(0).max(10000),
  w:z.number().int().min(200).max(4000),
  d:z.number().int().min(10).max(4000),
  h:z.number().int().min(10).max(2900),
  ...appearance,
}).strict();
const layout=z.object({
  width:z.number().int().min(1000).max(10000),
  depth:z.number().int().min(1000).max(10000),
  verified:z.boolean(),
  height:z.number().int().min(2100).max(4000).optional(),
  next:z.number().int().positive().max(1000000),
  items:z.array(item).max(180),
  fixtures:z.boolean().optional(),
  surfaces:surfacesSchema.optional(),
  outline:outlineSchema.optional(),
}).strict().refine(plan=>validOutline(plan.outline,plan.width,plan.depth)&&new Set(plan.items.map(entry=>entry.id)).size===plan.items.length&&plan.items.every(entry=>entry.id<plan.next&&(entry.mountHeight===undefined||entry.mountHeight+entry.h<=(plan.height??2700))&&fitsOutline(plan.outline,entry)));
const change=z.object({layout,version:z.number().int().min(0).max(1000000000)}).strict();
type Context={params:Promise<{projectId:string}>};
type Saved={layout:z.infer<typeof layout>;version:number};

export async function GET(_request:Request,{params}:Context){
  const session=await requireSessionUser();
  if(!session.ok)return session.response;
  if(session.user.role!=="CONTRACTOR")return jsonError("Forbidden",403);
  if(!await canDesign(session.user.id))return jsonError("Professional or AI Studio access required.",403);
  try{
    const {projectId}=await params;
    const [plan]=await prisma.$queryRaw<Array<{layout:Saved["layout"]|null;version:number|null}>>`
      SELECT f."layout",f."version" FROM "Project" p
      LEFT JOIN "ProjectFloorPlan" f ON f."projectId"=p."id"
      WHERE p."id"=${projectId} AND p."contractorId"=${session.user.id}
    `;
    if(!plan)return jsonError("Project not found",404);
    return jsonOk({layout:plan.layout,version:plan.version??0});
  }catch(error){return apiErrorResponse(error);}
}

export async function PUT(request:Request,{params}:Context){
  const session=await requireSessionUser();
  if(!session.ok)return session.response;
  if(session.user.role!=="CONTRACTOR")return jsonError("Forbidden",403);
  if(!await canDesign(session.user.id))return jsonError("Professional or AI Studio access required.",403);
  try{
    const {projectId}=await params;
    const body=change.parse(await request.json());
    const payload=JSON.stringify(body.layout);
    const owner=session.user.id;
    // Compare the revision at write time so concurrent editors cannot overwrite one another.
    const saved=body.version===0
      ? await prisma.$queryRaw<Saved[]>`
          INSERT INTO "ProjectFloorPlan" ("projectId","layout")
          SELECT "id",${payload}::jsonb FROM "Project" WHERE "id"=${projectId} AND "contractorId"=${owner}
          ON CONFLICT ("projectId") DO NOTHING RETURNING "layout","version"
        `
      : await prisma.$queryRaw<Saved[]>`
          UPDATE "ProjectFloorPlan" f SET "layout"=${payload}::jsonb,"version"=f."version"+1,"updatedAt"=CURRENT_TIMESTAMP
          FROM "Project" p WHERE f."projectId"=p."id" AND p."id"=${projectId} AND p."contractorId"=${owner} AND f."version"=${body.version}
          RETURNING f."layout",f."version"
        `;
    return saved[0]?jsonOk(saved[0]):jsonError("Project unavailable or plan has changed. Reopen the plan.",409);
  }catch(error){return apiErrorResponse(error);}
}
