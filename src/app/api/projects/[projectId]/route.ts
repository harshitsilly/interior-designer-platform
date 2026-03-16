import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonOk,
  requireAnyRole,
  requireProjectContractor,
  requireProjectAccess,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const PROJECT_STATUSES = [
  "PLANNING",
  "ACTIVE",
  "ON_HOLD",
  "COMPLETED",
  "CANCELLED",
] as const;

const updateProjectSchema = z
  .object({
    name: z.string().trim().min(1).optional(),
    description: z.string().trim().optional().nullable(),
    status: z.enum(PROJECT_STATUSES).optional(),
    contractorId: z.string().trim().optional().nullable(),
    clientUserId: z.string().trim().optional().nullable(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field is required",
  });

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ projectId: string }> },
) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  const roleError = requireAnyRole(sessionResult.user, ["CONTRACTOR"]);
  if (roleError) return roleError;

  try {
    const { projectId } = await context.params;
    const access = await requireProjectAccess(projectId, sessionResult.user);
    if (!access.ok) return access.response;

    const ownerError = requireProjectContractor(
      sessionResult.user,
      access.project,
    );
    if (ownerError) return ownerError;

    const body = updateProjectSchema.parse(await request.json());

    const project = await prisma.project.update({
      where: { id: projectId },
      data: {
        ...(body.name !== undefined ? { name: body.name } : {}),
        ...(body.description !== undefined
          ? { description: body.description }
          : {}),
        ...(body.status !== undefined ? { status: body.status } : {}),
        ...(body.contractorId !== undefined
          ? { contractorId: body.contractorId }
          : {}),
        ...(body.clientUserId !== undefined
          ? { clientUserId: body.clientUserId }
          : {}),
      },
    });

    return jsonOk(project);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
