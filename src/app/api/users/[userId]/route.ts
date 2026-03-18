import { NextRequest } from "next/server";
import { hash } from "bcryptjs";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const updateUserSchema = z
  .object({
    name: z.string().min(1, "Name is required").optional(),
    email: z.string().email("Invalid email address").optional(),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .optional(),
    role: z.enum(["CONTRACTOR", "LABOR", "USER"]).optional(),
  })
  .strict();

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ userId: string }> },
) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const { userId } = await context.params;
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      return jsonError("User not found", 404);
    }

    return jsonOk(user);
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ userId: string }> },
) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  // Only contractors can update users
  if (sessionResult.user.role !== "CONTRACTOR") {
    return jsonError("Only contractors can update users", 403);
  }

  try {
    const body = await request.json();
    const data = updateUserSchema.parse(body);

    const { userId } = await context.params;
    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!existingUser) {
      return jsonError("User not found", 404);
    }

    // Check if email is being changed and if it's already taken
    if (data.email && data.email.toLowerCase() !== existingUser.email) {
      const emailTaken = await prisma.user.findUnique({
        where: { email: data.email.toLowerCase() },
      });

      if (emailTaken) {
        return jsonError("Email already in use", 409);
      }
    }

    // Prepare update data
    const updateData: {
      name?: string;
      email?: string;
      passwordHash?: string;
      role?: "CONTRACTOR" | "LABOR" | "USER";
    } = {};

    if (data.name) updateData.name = data.name;
    if (data.email) updateData.email = data.email.toLowerCase();
    if (data.role) updateData.role = data.role;
    if (data.password) {
      updateData.passwordHash = await hash(data.password, 12);
    }

    // Update user
    const user = await prisma.user.update({
      where: { id: userId },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return jsonOk(user);
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ userId: string }> },
) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  // Only contractors can delete users
  if (sessionResult.user.role !== "CONTRACTOR") {
    return jsonError("Only contractors can delete users", 403);
  }

  try {
    const { userId } = await context.params;
    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!existingUser) {
      return jsonError("User not found", 404);
    }

    // Prevent deleting self
    if (existingUser.id === sessionResult.user.id) {
      return jsonError("Cannot delete your own account", 400);
    }

    // Delete user
    await prisma.user.delete({
      where: { id: userId },
    });

    return jsonOk({ message: "User deleted successfully" });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
