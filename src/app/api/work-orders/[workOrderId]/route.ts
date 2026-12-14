import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  requireAnyRole,
  requireProjectAccess,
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

const updateWorkOrderSchema = z
  .object({
    title: z.string().trim().min(1).optional(),
    description: z.string().trim().min(1).optional(),
    voiceMemoUrl: z.string().trim().url().optional().nullable(),
    status: workOrderStatusSchema.optional(),
  })
  .strict();

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ workOrderId: string }> },
) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const { workOrderId } = await params;

    const workOrder = await prisma.workOrder.findUnique({
      where: {
        id: workOrderId,
        ...(sessionResult.user.role === "LABOR" ? { laborAssignments: { some: { laborUserId: sessionResult.user.id } } } : {}),
      },
      include: {
        project: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!workOrder) {
      return jsonError("Work order not found", 404);
    }

    // Check access
    const access = await requireProjectAccess(
      workOrder.projectId,
      sessionResult.user,
    );
    if (!access.ok) return access.response;

    return jsonOk(sessionResult.user.role==="USER"?{...workOrder,voiceMemoUrl:null}:workOrder);
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ workOrderId: string }> },
) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  const roleError = requireAnyRole(sessionResult.user, ["CONTRACTOR", "LABOR"]);
  if (roleError) return roleError;

  try {
    const { workOrderId } = await params;
    const body = updateWorkOrderSchema.parse(await request.json());

    const workOrder = await prisma.workOrder.findUnique({
      where: {
        id: workOrderId,
        ...(sessionResult.user.role === "LABOR" ? { laborAssignments: { some: { laborUserId: sessionResult.user.id } } } : {}),
      },
      select: { id: true, projectId: true },
    });

    if (!workOrder) {
      return jsonError("Work order not found", 404);
    }

    const access = await requireProjectAccess(
      workOrder.projectId,
      sessionResult.user,
    );
    if (!access.ok) return access.response;

    if (sessionResult.user.role === "LABOR" && (body.title !== undefined ||
      body.description !== undefined || body.voiceMemoUrl !== undefined ||
      (body.status !== "IN_PROGRESS" && body.status !== "DONE")))
      return jsonError("Only work progress can be updated.", 403);
    const updatedWorkOrder = await prisma.workOrder.update({
      where: {
        id: workOrderId,
        ...(sessionResult.user.role === "LABOR" ? { laborAssignments: { some: { laborUserId: sessionResult.user.id } } } : {}),
      },
      data: {
        ...(body.title !== undefined && { title: body.title }),
        ...(body.description !== undefined && {
          description: body.description,
        }),
        ...(body.voiceMemoUrl !== undefined && {
          voiceMemoUrl: body.voiceMemoUrl,
        }),
        ...(body.status !== undefined && { status: body.status }),
      },
    });

    return jsonOk(updatedWorkOrder);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
