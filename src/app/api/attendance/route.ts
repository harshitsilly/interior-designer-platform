import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  normalizeDateOnly,
  parsePagination,
  requireAnyRole,
  requireProjectAccess,
  requireProjectContractor,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const ATTENDANCE_STATUSES = ["PRESENT", "ABSENT", "HALF_DAY", "LEAVE"] as const;

const attendanceStatusSchema = z.enum(ATTENDANCE_STATUSES);

const listAttendanceQuerySchema = z
  .object({
    projectId: z.string().trim().optional(),
    laborUserId: z.string().trim().optional(),
    status: attendanceStatusSchema.optional(),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .optional(),
  })
  .strict();

const markAttendanceSchema = z
  .object({
    projectId: z.string().trim().min(1),
    laborUserId: z.string().trim().min(1),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    status: attendanceStatusSchema.optional(),
    checkInAt: z.string().datetime().optional().nullable(),
    checkOutAt: z.string().datetime().optional().nullable(),
    notes: z.string().trim().optional().nullable(),
  })
  .strict();

export async function GET(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const query = listAttendanceQuerySchema.parse({
      projectId: request.nextUrl.searchParams.get("projectId") ?? undefined,
      laborUserId: request.nextUrl.searchParams.get("laborUserId") ?? undefined,
      status: request.nextUrl.searchParams.get("status") ?? undefined,
      date: request.nextUrl.searchParams.get("date") ?? undefined,
    });

    const { skip, take, page, limit } = parsePagination(request);
    const normalizedDate = query.date ? normalizeDateOnly(query.date) : null;
    if (query.date && !normalizedDate) {
      return jsonError("Invalid date format", 400);
    }

    const where = {
      ...(query.projectId ? { projectId: query.projectId } : {}),
      ...(query.laborUserId ? { laborUserId: query.laborUserId } : {}),
      ...(query.status ? { status: query.status } : {}),
      ...(normalizedDate ? { date: normalizedDate } : {}),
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

    const attendance = await prisma.attendance.findMany({
      where,
      skip,
      take,
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
    });

    return jsonOk({ items: attendance, page, limit });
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
    const body = markAttendanceSchema.parse(await request.json());
    const normalizedDate = normalizeDateOnly(body.date);
    if (!normalizedDate) {
      return jsonError("Invalid date format", 400);
    }

    const access = await requireProjectAccess(
      body.projectId,
      sessionResult.user,
    );
    if (!access.ok) return access.response;

    if (sessionResult.user.role === "CONTRACTOR") {
      const ownerError = requireProjectContractor(
        sessionResult.user,
        access.project,
      );
      if (ownerError) return ownerError;
    }

    if (
      sessionResult.user.role === "LABOR" &&
      sessionResult.user.id !== body.laborUserId
    ) {
      return jsonError("Labor can only mark own attendance", 403);
    }

    const laborUser = await prisma.user.findUnique({
      where: { id: body.laborUserId },
      select: { id: true, role: true },
    });
    if (!laborUser || laborUser.role !== "LABOR") {
      return jsonError("laborUserId must reference a LABOR user", 400);
    }

    const attendance = await prisma.attendance.upsert({
      where: {
        projectId_laborUserId_date: {
          projectId: body.projectId,
          laborUserId: body.laborUserId,
          date: normalizedDate,
        },
      },
      update: {
        status: body.status,
        ...(body.checkInAt !== undefined && {
          checkInAt: body.checkInAt ? new Date(body.checkInAt) : null,
        }),
        ...(body.checkOutAt !== undefined && {
          checkOutAt: body.checkOutAt ? new Date(body.checkOutAt) : null,
        }),
        ...(body.notes !== undefined && { notes: body.notes }),
        markedById: sessionResult.user.id,
      },
      create: {
        projectId: body.projectId,
        laborUserId: body.laborUserId,
        date: normalizedDate,
        status: body.status,
        checkInAt: body.checkInAt ? new Date(body.checkInAt) : null,
        checkOutAt: body.checkOutAt ? new Date(body.checkOutAt) : null,
        notes: body.notes ?? null,
        markedById: sessionResult.user.id,
      },
    });

    return jsonOk(attendance, 201);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
