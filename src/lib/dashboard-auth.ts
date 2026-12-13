import { redirect } from "next/navigation";
import { cache } from "react";

import { type AppUserRole, getAuthSession } from "@/lib/auth";

const readSession = cache(getAuthSession);

const ROLE_HOME: Record<AppUserRole, string> = {
  CONTRACTOR: "/contractor",
  LABOR: "/labor",
  USER: "/user/projects",
};

export async function requireDashboardSession(allowedRoles?: AppUserRole[]) {
  const session = await readSession();

  if (!session?.user?.id || !session.user.role) {
    redirect("/");
  }

  if (allowedRoles && !allowedRoles.includes(session.user.role)) {
    redirect(ROLE_HOME[session.user.role]);
  }

  return session;
}

export function roleHomePath(role: AppUserRole) {
  return ROLE_HOME[role];
}
