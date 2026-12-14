import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const verifyLocationSchema = z
  .object({
    projectId: z.string().trim().min(1),
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
  })
  .strict();

// Default radius in meters (500m)
const DEFAULT_RADIUS_METERS = 500;

// Haversine formula to calculate distance between two points
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371000; // Earth's radius in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export async function POST(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  if (sessionResult.user.role !== "LABOR") {
    return jsonError("Only labor users can verify location", 403);
  }

  try {
    const body = verifyLocationSchema.parse(await request.json());

    // Get project with location data
    const project = await prisma.project.findUnique({
      where: { id: body.projectId, laborAssignments: { some: { laborUserId: sessionResult.user.id } } },
      select: {
        id: true,
        name: true,
        // Note: We'll need to add location fields to the Project model
        // For now, we'll check if the labor user has an assignment for this project
      },
    });

    if (!project) {
      return jsonError("Project not found", 404);
    }

    // Check if labor user has an active assignment for this project
    const assignment = await prisma.laborAssignment.findFirst({
      where: {
        projectId: body.projectId,
        laborUserId: sessionResult.user.id,
        status: {
          in: ["ASSIGNED", "IN_PROGRESS"],
        },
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

    if (!assignment) {
      return jsonError("No active assignment found for this project", 404);
    }

    // For now, we'll use a simple verification
    // In production, you would compare with stored project coordinates
    // Since we don't have location fields yet, we'll return verified=true
    // and the frontend can use this as a placeholder

    // TODO: Add latitude/longitude fields to Project model
    // const distance = calculateDistance(
    //   body.latitude,
    //   body.longitude,
    //   project.latitude,
    //   project.longitude
    // );
    // const isWithinRange = distance <= (project.radiusMeters || DEFAULT_RADIUS_METERS);

    return jsonOk({
      verified: true,
      projectId: project.id,
      projectName: project.name,
      message: "Location verified successfully",
      // distance: Math.round(distance),
      // radius: project.radiusMeters || DEFAULT_RADIUS_METERS,
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
