import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  parsePagination,
  requireAnyRole,
  requireProjectAccess,
  requireProjectContractor,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const LABOR_ASSIGNMENT_STATUSES = [
  "ASSIGNED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
] as const;

const laborAssignmentStatusSchema = z.enum(LABOR_ASSIGNMENT_STATUSES);

const listLaborAssignmentQuerySchema = z
  .object({
    projectId: z.string().trim().optional(),
    workOrderId: z.string().trim().optional(),
    laborUserId: z.string().trim().optional(),
    status: laborAssignmentStatusSchema.optional(),
  })
  .strict();

const createLaborAssignmentSchema = z
  .object({
    projectId: z.string().trim().min(1),
    workOrderId: z.string().trim().optional().nullable(),
    laborUserId: z.string().trim().min(1),
    notes: z.string().trim().optional().nullable(),
    status: laborAssignmentStatusSchema.optional(),
    startsOn: z.string().datetime().optional().nullable(),
    endsOn: z.string().datetime().optional().nullable(),
  })
  .strict();

export async function GET(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const query = listLaborAssignmentQuerySchema.parse({
      projectId: request.nextUrl.searchParams.get("projectId") ?? undefined,
      workOrderId: request.nextUrl.searchParams.get("workOrderId") ?? undefined,
      laborUserId: request.nextUrl.searchParams.get("laborUserId") ?? undefined,
      status: request.nextUrl.searchParams.get("status") ?? undefined,
    });

    const { skip, take, page, limit } = parsePagination(request);

    const where = {
      ...(query.projectId ? { projectId: query.projectId } : {}),
      ...(query.workOrderId ? { workOrderId: query.workOrderId } : {}),
      ...(query.laborUserId ? { laborUserId: query.laborUserId } : {}),
      ...(query.status ? { status: query.status } : {}),
      ...(sessionResult.user.role === "CONTRACTOR"
        ? {
            project: {
              OR: [
                { contractorId: sessionResult.user.id },
                { members: { some: { userId: sessionResult.user.id } } },
              ],
            },
          }
        : {}),
      ...(sessionResult.user.role === "LABOR"
        ? {
            OR: [
              { laborUserId: sessionResult.user.id },
              {
                project: {
                  members: { some: { userId: sessionResult.user.id } },
                },
              },
            ],
          }
        : {}),
      ...(sessionResult.user.role === "USER"
        ? {
            project: {
              OR: [
                { clientUserId: sessionResult.user.id },
                { members: { some: { userId: sessionResult.user.id } } },
              ],
            },
          }
        : {}),
    };

    const assignments = await prisma.laborAssignment.findMany({
      where,
      skip,
      take,
      orderBy: { createdAt: "desc" },
    });

    return jsonOk({ items: assignments, page, limit });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  const roleError = requireAnyRole(sessionResult.user, ["CONTRACTOR"]);
  if (roleError) return roleError;

  try {
    const body = createLaborAssignmentSchema.parse(await request.json());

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

    if (body.workOrderId) {
      const workOrder = await prisma.workOrder.findUnique({
        where: { id: body.workOrderId },
        select: { id: true, projectId: true },
      });
      if (!workOrder || workOrder.projectId !== body.projectId) {
        return jsonError("Work order is invalid for this project", 400);
      }
    }

    const laborUser = await prisma.user.findUnique({
      where: { id: body.laborUserId },
      select: { id: true, role: true },
    });
    if (!laborUser || laborUser.role !== "LABOR") {
      return jsonError("laborUserId must reference a LABOR user", 400);
    }

    const assignment = await prisma.laborAssignment.create({
      data: {
        projectId: body.projectId,
        workOrderId: body.workOrderId ?? null,
        laborUserId: body.laborUserId,
        assignedById: sessionResult.user.id,
        notes: body.notes ?? null,
        status: body.status,
        startsOn: body.startsOn ? new Date(body.startsOn) : null,
        endsOn: body.endsOn ? new Date(body.endsOn) : null,
      },
    });

    return jsonOk(assignment, 201);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
