import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonOk, jsonError,
  parsePagination,
  projectVisibilityWhere,
  requireProjectAccess,
  requireProjectContractor,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const WORK_ORDER_STATUSES = [
  "OPEN",
  "IN_PROGRESS",
  "DONE",
  "CANCELLED",
] as const;

const workOrderStatusSchema = z.enum(WORK_ORDER_STATUSES);

const listWorkOrderQuerySchema = z
  .object({
    projectId: z.string().trim().optional(),
    status: workOrderStatusSchema.optional(),
  })
  .strict();

const createWorkOrderSchema = z
  .object({
    projectId: z.string().trim().min(1),
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    voiceMemoUrl: z.string().trim().url().optional().nullable(),
    status: workOrderStatusSchema.optional(),
  })
  .strict();

export async function GET(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const query = listWorkOrderQuerySchema.parse({
      projectId: request.nextUrl.searchParams.get("projectId") ?? undefined,
      status: request.nextUrl.searchParams.get("status") ?? undefined,
    });

    const { skip, take, page, limit } = parsePagination(request);

    const workOrders = await prisma.workOrder.findMany({
      where: {
        project: projectVisibilityWhere(sessionResult.user),
        ...(sessionResult.user.role === "LABOR" ? { laborAssignments: { some: { laborUserId: sessionResult.user.id } } } : {}),
        ...(query.projectId ? { projectId: query.projectId } : {}),
        ...(query.status ? { status: query.status } : {}),
      },
      skip,
      take,
      orderBy: { createdAt: "desc" },
    });

    return jsonOk({ items: sessionResult.user.role==="USER"?workOrders.map(w=>({...w,voiceMemoUrl:null})):workOrders, page, limit });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const body = createWorkOrderSchema.parse(await request.json());

    const access = await requireProjectAccess(
      body.projectId,
      sessionResult.user,
    );
    if (!access.ok) return access.response;

    const ownerError = requireProjectContractor(
      sessionResult.user,
      access.project,
    );
    if (ownerError) return ownerError;

    const workOrder = await prisma.$transaction(async tx=>{
      await tx.$queryRaw`select id from public."Project" where id=${body.projectId} for update`
      const existing=await tx.workOrder.findFirst({where:{projectId:body.projectId,title:{equals:body.title,mode:"insensitive"},description:body.description,status:{in:["OPEN","IN_PROGRESS"]}},select:{id:true}})
      if(existing)return null
      return tx.workOrder.create({
      data: {
        projectId: body.projectId,
        createdById: sessionResult.user.id,
        title: body.title,
        description: body.description,
        voiceMemoUrl: body.voiceMemoUrl ?? null,
        status: body.status,
      },
    });

    });
    if(!workOrder)return jsonError("This active order already exists. Add a room or a different instruction for separate work.",409)
    return jsonOk(workOrder, 201);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
