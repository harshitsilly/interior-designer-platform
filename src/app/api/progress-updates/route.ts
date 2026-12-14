import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  parsePagination,
  projectVisibilityWhere,
  requireAnyRole,
  requireProjectAccess,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const listProgressUpdateQuerySchema = z
  .object({
    projectId: z.string().trim().optional(),
    workOrderId: z.string().trim().optional(),
  })
  .strict();

const createProgressUpdateSchema = z
  .object({
    projectId: z.string().trim().min(1),
    workOrderId: z.string().trim().optional().nullable(),
    message: z.string().trim().min(1),
    percentComplete: z.number().int().min(0).max(100).optional().nullable(),
    mediaUrl: z.string().trim().url().optional().nullable(),
  })
  .strict();

export async function GET(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const query = listProgressUpdateQuerySchema.parse({
      projectId: request.nextUrl.searchParams.get("projectId") ?? undefined,
      workOrderId: request.nextUrl.searchParams.get("workOrderId") ?? undefined,
    });

    const { skip, take, page, limit } = parsePagination(request);

    const user = sessionResult.user;
    if (user.role === "USER") {
      const items = await prisma.progressUpdate.findMany({
        where: {
          project: { clientUserId: user.id },
          id: { startsWith: "daily-" },
          projectId: query.projectId,
          workOrderId: query.workOrderId,
        },
        select: { id: true, message: true, projectId: true, createdAt: true },
        skip,
        take,
        orderBy: { createdAt: "desc" },
      });
      return jsonOk({ items, page, limit });
    }
    const progressUpdates = await prisma.progressUpdate.findMany({
      where: {
        project: projectVisibilityWhere(user),
        ...(user.role === "LABOR" ? { authorId: user.id } : {}),
        OR: [
          { NOT: { id: { startsWith: "issue-" } } },
          { project: { contractorId: user.id } },
        ],
        ...(query.projectId ? { projectId: query.projectId } : {}),
        ...(query.workOrderId ? { workOrderId: query.workOrderId } : {}),
      },
      skip,
      take,
      orderBy: { createdAt: "desc" },
    });

    return jsonOk({ items: progressUpdates, page, limit });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  const roleError = requireAnyRole(sessionResult.user, ["CONTRACTOR", "LABOR"]);
  if (roleError) return roleError;

  try {
    const body = createProgressUpdateSchema.parse(await request.json());

    const access = await requireProjectAccess(
      body.projectId,
      sessionResult.user,
    );
    if (!access.ok) return access.response;

    if (body.workOrderId) {
      const workOrder = await prisma.workOrder.findUnique({
        where: {
          id: body.workOrderId,
          ...(sessionResult.user.role === "LABOR" ? { laborAssignments: { some: { laborUserId: sessionResult.user.id } } } : {}),
        },
        select: { id: true, projectId: true },
      });
      if (!workOrder || workOrder.projectId !== body.projectId) {
        return jsonError("Work order is invalid for this project", 400);
      }
    }

    const progressUpdate = await prisma.progressUpdate.create({
      data: {
        projectId: body.projectId,
        workOrderId: body.workOrderId ?? null,
        authorId: sessionResult.user.id,
        message: body.message,
        percentComplete: body.percentComplete ?? null,
        mediaUrl: body.mediaUrl ?? null,
      },
    });

    return jsonOk(progressUpdate, 201);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
