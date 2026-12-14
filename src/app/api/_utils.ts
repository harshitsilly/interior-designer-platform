import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";

import { getAuthSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type ApiSessionUser = {
  id: string;
  role: "CONTRACTOR" | "LABOR" | "USER";
};

export type ApiRole = ApiSessionUser["role"];

const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

export function jsonOk<T>(data: T, status = 200): NextResponse {
  return NextResponse.json({ data }, { status });
}

export function jsonError(message: string, status = 400): NextResponse {
  return NextResponse.json({ error: message }, { status });
}

export function requireAnyRole(
  user: ApiSessionUser,
  roles: readonly ApiRole[],
): NextResponse | null {
  if (!roles.includes(user.role)) {
    return jsonError("Forbidden", 403);
  }

  return null;
}

export function requireProjectContractor(
  user: ApiSessionUser,
  project: { contractorId: string | null },
): NextResponse | null {
  if (user.role !== "CONTRACTOR" || project.contractorId !== user.id) {
    return jsonError("Forbidden", 403);
  }

  return null;
}

export function parsePagination(request: NextRequest): {
  page: number;
  limit: number;
  skip: number;
  take: number;
} {
  const pageRaw = request.nextUrl.searchParams.get("page") ?? "1";
  const limitRaw =
    request.nextUrl.searchParams.get("limit") ?? `${DEFAULT_PAGE_SIZE}`;

  const page = Math.max(1, Number(pageRaw) || 1);
  const requestedLimit = Number(limitRaw) || DEFAULT_PAGE_SIZE;
  const limit = Math.min(MAX_PAGE_SIZE, Math.max(1, requestedLimit));

  return {
    page,
    limit,
    skip: (page - 1) * limit,
    take: limit,
  };
}

export function normalizeDateOnly(value: string | Date): Date | null {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return null;

    return new Date(
      Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate()),
    );
  }

  const trimmed = value.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return null;
  }

  const date = new Date(`${trimmed}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date;
}

export function projectVisibilityWhere(user: ApiSessionUser) {
  if (user.role === "CONTRACTOR") return { contractorId: user.id };
  if (user.role === "LABOR") return {
    OR: [
      { members: { some: { userId: user.id, role: "LABOR" as const } } },
      { laborAssignments: { some: { laborUserId: user.id } } },
    ],
  };
  return { clientUserId: user.id };
}

export function workspaceWorkers(contractorId: string) {
  return {
    role: "LABOR" as const,
    OR: [
      { projectMemberships: { some: { role: "LABOR" as const, project: { contractorId } } } },
      { laborAssignments: { some: { project: { contractorId } } } },
    ],
  };
}

export async function knownClient(contractorId: string, id: string) {
  return prisma.user.findFirst({
    where: { id, role: "USER", clientProjects: { some: { contractorId } } },
    select: { id: true },
  });
}

export async function requireProjectAccess(
  projectId: string,
  user: ApiSessionUser,
): Promise<
  | {
      ok: true;
      project: {
        id: string;
        contractorId: string | null;
        clientUserId: string | null;
      };
    }
  | { ok: false; response: NextResponse }
> {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      ...projectVisibilityWhere(user),
    },
    select: {
      id: true,
      contractorId: true,
      clientUserId: true,
    },
  });

  if (!project) {
    return { ok: false, response: jsonError("Project not found", 404) };
  }

  return { ok: true, project };
}

export async function requireSessionUser(): Promise<
  { ok: true; user: ApiSessionUser } | { ok: false; response: NextResponse }
> {
  const session = await getAuthSession();

  if (!session?.user?.id || !session.user.role) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  return {
    ok: true,
    user: {
      id: session.user.id,
      role: session.user.role,
    },
  };
}

export function apiErrorResponse(error: unknown): NextResponse {
  if (error instanceof ZodError) {
    return NextResponse.json(
      { error: "Validation error", issues: error.flatten() },
      { status: 400 },
    );
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof error.code === "string"
  ) {
    if (error.code === "P2025") {
      return jsonError("Resource not found", 404);
    }

    if (error.code === "P2002") {
      return jsonError("Duplicate resource", 409);
    }
  }

  if (error instanceof Error) {
    if (error.message.includes("ACTIVE_PROJECT_LIMIT"))
      return jsonError("Active project limit reached. Complete an active project or upgrade your plan.", 409);
    return jsonError("Unable to process this request.", 400);
  }

  return jsonError("Internal Server Error", 500);
}
