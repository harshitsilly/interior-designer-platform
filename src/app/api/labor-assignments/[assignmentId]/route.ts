import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonError,
  jsonOk,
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

const updateLaborAssignmentSchema = z
  .object({
    notes: z.string().trim().optional().nullable(),
    status: laborAssignmentStatusSchema.optional(),
    startsOn: z.string().datetime().optional().nullable(),
    endsOn: z.string().datetime().optional().nullable(),
  })
  .strict();

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ assignmentId: string }> },
) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const { assignmentId } = await params;

    const assignment = await prisma.laborAssignment.findUnique({
      where: { id: assignmentId },
      include: {
        project: {
          select: {
            id: true,
            name: true,
          },
        },
        workOrder: {
          select: {
            id: true,
            title: true,
          },
        },
        laborUser: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!assignment || sessionResult.user.role === "USER" || (sessionResult.user.role === "LABOR" && assignment.laborUserId !== sessionResult.user.id)) {
      return jsonError("Assignment not found", 404);
    }

    // Check access
    const access = await requireProjectAccess(
      assignment.projectId,
      sessionResult.user,
    );
    if (!access.ok) return access.response;

    return jsonOk(assignment);
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ assignmentId: string }> },
) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  const roleError = requireAnyRole(sessionResult.user, ["CONTRACTOR", "LABOR"]);
  if (roleError) return roleError;

  try {
    const { assignmentId } = await params;
    const body = updateLaborAssignmentSchema.parse(await request.json());

    const assignment = await prisma.laborAssignment.findUnique({
      where: { id: assignmentId },
      select: { id: true, projectId: true, laborUserId: true, status: true },
    });

    if (!assignment) {
      return jsonError("Assignment not found", 404);
    }

    const access = await requireProjectAccess(
      assignment.projectId,
      sessionResult.user,
    );
    if (!access.ok) return access.response;

    if (sessionResult.user.role === "LABOR" &&
      (body.startsOn !== undefined || body.endsOn !== undefined ||
        (body.status !== "IN_PROGRESS" && body.status !== "COMPLETED") ||
        !["ASSIGNED", "IN_PROGRESS"].includes(assignment.status)))
      return jsonError("Only active assignment progress can be updated.", 403);

    // Labor can only update their own assignments
    if (
      sessionResult.user.role === "LABOR" &&
      sessionResult.user.id !== assignment.laborUserId
    ) {
      return jsonError("Labor can only update own assignments", 403);
    }

    const updatedAssignment = await prisma.laborAssignment.update({
      where: { id: assignmentId },
      data: {
        ...(body.notes !== undefined && { notes: body.notes }),
        ...(body.status !== undefined && { status: body.status }),
        ...(body.startsOn !== undefined && {
          startsOn: body.startsOn ? new Date(body.startsOn) : null,
        }),
        ...(body.endsOn !== undefined && {
          endsOn: body.endsOn ? new Date(body.endsOn) : null,
        }),
      },
    });

    return jsonOk(updatedAssignment);
  } catch (error) {
    return apiErrorResponse(error);
  }
}

