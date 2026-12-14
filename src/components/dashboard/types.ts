import { type AppUserRole } from "@/lib/auth";

export type DashboardRole = AppUserRole;

export const PROJECT_SECTIONS = [
  { id: "project-dashboard", label: "Overview" },
  { id: "progress-updates", label: "Site updates" },
  { id: "work-orders", label: "Work orders" },
] as const;

export type ProjectSection = (typeof PROJECT_SECTIONS)[number]["id"];

export function getProjectSectionFromSegment(segment: string) {
  return PROJECT_SECTIONS.find(({ id }) => id === segment)?.id;
}

export const PROJECT_STATUSES = [
  "PLANNING",
  "ACTIVE",
  "ON_HOLD",
  "COMPLETED",
  "CANCELLED",
] as const;
export const ESTIMATE_STATUSES = [
  "DRAFT",
  "SUBMITTED",
  "APPROVED",
  "REJECTED",
] as const;
export const INVOICE_STATUSES = [
  "DRAFT",
  "ISSUED",
  "PARTIALLY_PAID",
  "PAID",
  "OVERDUE",
  "CANCELLED",
] as const;
export const WORK_ORDER_STATUSES = [
  "OPEN",
  "IN_PROGRESS",
  "DONE",
  "CANCELLED",
] as const;
export const LABOR_ASSIGNMENT_STATUSES = [
  "ASSIGNED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
] as const;
export const ATTENDANCE_STATUSES = [
  "PRESENT",
  "ABSENT",
  "HALF_DAY",
  "LEAVE",
] as const;
export const IMPROVEMENT_REQUEST_STATUSES = [
  "OPEN",
  "IN_REVIEW",
  "ACCEPTED",
  "REJECTED",
  "IMPLEMENTED",
] as const;

export type DashboardNavItem = {
  label: string;
  href: string;
};

export const DASHBOARD_NAV: Record<DashboardRole, DashboardNavItem[]> = {
  CONTRACTOR: [
    { label: "Site dashboard", href: "/contractor" },
    { label: "Projects", href: "/contractor/projects" },
    { label: "Estimates", href: "/contractor/estimates" },
    { label: "Invoices", href: "/contractor/invoices" },
    { label: "Work Orders", href: "/contractor/work-orders" },
    { label: "Labor Assignments", href: "/contractor/labor-assignments" },
    { label: "Attendance", href: "/contractor/attendance" },
    { label: "Progress Updates", href: "/contractor/progress-updates" },
    { label: "Improvements", href: "/contractor/improvement-requests" },
    { label: "Team", href: "/contractor/team" },
    { label: "Design studio", href: "/contractor/studio" },
    { label: "Subscription", href: "/contractor/subscription" },
  ],
  LABOR: [
    {label:"आज की रिपोर्ट", href:"/labor"},
    { label: "Attendance", href: "/labor/attendance" },
    { label: "Work Orders", href: "/labor/work-orders" },
    { label: "Progress Updates", href: "/labor/progress-updates" },
  ],
  USER: [
    { label: "Projects", href: "/user/projects" },
    { label: "Estimates", href: "/user/estimates" },
    { label: "Invoices", href: "/user/invoices" },
    { label: "Improvements", href: "/user/improvement-requests" },
  ],
};

