import { redirect } from "next/navigation";

import { type AppUserRole, getAuthSession } from "@/lib/auth";

const ROLE_HOME: Record<AppUserRole, string> = {
  CONTRACTOR: "/contractor/projects",
  LABOR: "/labor/attendance",
  USER: "/user/projects",
};

export async function requireDashboardSession(allowedRoles?: AppUserRole[]) {
  const session = await getAuthSession();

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
