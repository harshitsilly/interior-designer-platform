import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  parsePagination,
  workspaceWorkers,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const listLaborQuerySchema = z
  .object({
    role: z.enum(["LABOR"]).optional(),
  })
  .strict();

export async function GET(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    if (sessionResult.user.role !== "CONTRACTOR") return jsonError("Forbidden", 403);
    listLaborQuerySchema.parse({
      role: request.nextUrl.searchParams.get("role") ?? undefined,
    });

    const { skip, take, page, limit } = parsePagination(request);

    const where = workspaceWorkers(sessionResult.user.id);

    const laborUsers = await prisma.user.findMany({
      where,
      skip,
      take,
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    return jsonOk({ items: laborUsers, page, limit });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
