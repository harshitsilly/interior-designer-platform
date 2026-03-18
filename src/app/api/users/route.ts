import { NextRequest } from "next/server";
import { hash } from "bcryptjs";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  parsePagination,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const createUserSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    role: z.enum(["CONTRACTOR", "LABOR", "USER"]),
  })
  .strict();

const listUsersQuerySchema = z
  .object({
    role: z.enum(["CONTRACTOR", "LABOR", "USER"]).optional(),
    search: z.string().optional(),
  })
  .strict();

export async function GET(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const query = listUsersQuerySchema.parse({
      role: request.nextUrl.searchParams.get("role") ?? undefined,
      search: request.nextUrl.searchParams.get("search") ?? undefined,
    });

    const { skip, take, page, limit } = parsePagination(request);

    const where = {
      ...(query.role ? { role: query.role } : {}),
      ...(query.search
        ? {
            OR: [
              { name: { contains: query.search, mode: "insensitive" as const } },
              { email: { contains: query.search, mode: "insensitive" as const } },
            ],
          }
        : {}),
    };

    const users = await prisma.user.findMany({
      where,
      skip,
      take,
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return jsonOk({ items: users, page, limit });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  // Only contractors can create users
  if (sessionResult.user.role !== "CONTRACTOR") {
    return jsonError("Only contractors can create users", 403);
  }

  try {
    const body = await request.json();
    const data = createUserSchema.parse(body);

    // Check if user with email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email.toLowerCase() },
    });

    if (existingUser) {
      return jsonError("User with this email already exists", 409);
    }

    // Hash password
    const passwordHash = await hash(data.password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email.toLowerCase(),
        passwordHash,
        role: data.role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return jsonOk(user, 201);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
