import {canDesign} from "@/lib/plan-access";
import type { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  requireSessionUser,
  workspaceWorkers,
} from "@/app/api/_utils";
import {
  nextDay,
  normalize,
  plannedDate,
  propose,
  type Calendar,
} from "@/lib/tomorrow";

async function drafts(
  tx: Prisma.TransactionClient,
  owner: string,
  date: string,
  projectId?: string,
) {
  const midnight = new Date(date + "T00:00:00+05:30");
  const sites = await tx.project.findMany({
    where: { contractorId: owner, status: "ACTIVE", id: projectId },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      status: true,
      createdAt: true,
      workOrders: {
        where: {
          OR: [
            { status: { in: ["OPEN", "IN_PROGRESS"] } },
            { description: { startsWith: "[Planned " + date + "]" } },
            { id: { startsWith: "stage-" } },
          ],
        },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          description: true,
          status: true,
          updatedAt: true,
          laborAssignments: {
            orderBy: { id: "asc" },
            where: {
              status: { in: ["ASSIGNED", "IN_PROGRESS"] },
              AND: [
                {
                  OR: [
                    { startsOn: null },
                    {
                      startsOn: { lt: new Date(midnight.getTime() + 86400000) },
                    },
                  ],
                },
                { OR: [{ endsOn: null }, { endsOn: { gte: midnight } }] },
              ],
            },
            select: {
              laborUserId: true,
              laborUser: { select: { name: true } },
            },
          },
          progressUpdates: {
            where: {
              OR: [
                { id: { startsWith: "daily-" } },
                { id: { startsWith: "issue-" } },
              ],
            },
            orderBy: [{ createdAt: "desc" }, { id: "asc" }],
            select: { id: true, message: true, createdAt: true },
          },
        },
      },
    },
  });
  const calendars = await tx.$queryRaw<
    Calendar[]
  >`SELECT p.id, to_char(a.start_day,'YYYY-MM-DD') AS start,a.plan,a.revision
 FROM public."Project" p JOIN interior_ops.project_programmes a ON a.project_id=p.id
 WHERE p."contractorId"=${owner} AND p.status='ACTIVE' AND (${projectId ?? null}::text IS NULL OR p.id=${projectId ?? null})`;
  const list = sites.flatMap((s) => {
    const draft = propose(
      s,
      calendars.find((c) => c.id === s.id),
      date,
    );
    return draft ? [draft] : [];
  });
  return { list, sites };
}

export async function GET(req: Request) {
  const session = await requireSessionUser();
  if (!session.ok) return session.response;
  if (session.user.role !== "CONTRACTOR") return jsonError("Forbidden", 403);
  if(!await canDesign(session.user.id))return jsonError("Professional or AI Studio access required.",403);
  const requested = new URL(req.url).searchParams.getAll("projectId");
  if (requested.length > 1 || (requested.length && !requested[0].trim()))
    return jsonError("Choose one project.",400);
  const owner = session.user.id,
    date = nextDay(new Date());
  try {
    const [{ list }, people] = await Promise.all([
      drafts(prisma, owner, date, requested[0]),
      prisma.user.findMany({
        where: workspaceWorkers(owner),
        select: { id: true, name: true },
        orderBy: { name: "asc" },
      }),
    ]);
    return jsonOk({ date, sites: list, people });
  } catch (e) {
    return apiErrorResponse(e);
  }
}

const approval = z
  .object({
    date: z.string().length(10),
    projectId: z.string().min(1),
    key: z.string().min(1),
    title: z.string().trim().min(1).max(140),
    notes: z.string().trim().max(4000),
    worker: z.string().max(200),
    kind: z.enum(["stage", "continue"]),
    original: z.string(),
  })
  .strict();

export async function POST(req: Request) {
  const session = await requireSessionUser();
  if (!session.ok) return session.response;
  if (session.user.role !== "CONTRACTOR") return jsonError("Forbidden", 403);
  if(!await canDesign(session.user.id))return jsonError("Professional or AI Studio access required.",403);
  const owner = session.user.id;
  try {
    const input = approval.parse(await req.json());
    const { date, projectId, worker, title, notes, key } = input;
    return await prisma.$transaction(
      async (tx) => {
        const locked = await tx.$queryRaw<
          { id: string }[]
        >`SELECT id FROM public."Project" WHERE id=${projectId} AND "contractorId"=${owner} AND status='ACTIVE' FOR UPDATE`;
        if (!locked.length) return jsonError("Active site unavailable", 404);
        if (date !== nextDay(new Date()))
          return jsonError("The date changed. Refresh the draft.", 409);
        const { list, sites } = await drafts(tx, owner, date, projectId);
        const proposal = list[0]?.items.find((i) => i.key === key);
        if (
          !proposal ||
          proposal.kind !== input.kind ||
          JSON.stringify(proposal) !== input.original
        )
          return jsonError("Work or calendar changed. Refresh the draft.", 409);
        const existing = sites[0].workOrders.find((w) => w.id === key);
        if (
          sites[0].workOrders.some(
            (w) =>
              w.id !== key &&
              normalize(w.title) === normalize(title) &&
              (plannedDate(w.description) === date ||
                ["OPEN", "IN_PROGRESS"].includes(w.status)),
          )
        )
          return jsonError(
            "This title is already in use. Check the work orders.",
            409,
          );
        if (
          worker &&
          !(await tx.user.findFirst({
            where: { ...workspaceWorkers(owner), id: worker },
            select: { id: true },
          }))
        )
          return jsonError("Worker unavailable.", 409);
        if (existing && worker && existing.laborAssignments.length)
          return jsonError("This order already has a team.", 409);
        const data = {
          title,
          description: ("[Planned " + date + "] " + notes).trim(),
        };
        if (existing) {
          const { count } = await tx.workOrder.updateMany({
            where: {
              id: key,
              projectId,
              updatedAt: existing.updatedAt,
              status: { in: ["OPEN", "IN_PROGRESS"] },
            },
            data,
          });
          if (!count)
            return jsonError("Order changed. Refresh the draft.", 409);
        } else {
          if (input.kind !== "stage")
            return jsonError("Order unavailable", 409);
          await tx.workOrder.create({
            data: { ...data, id: key, createdById: owner, projectId },
          });
        }
        if (worker)
          await tx.laborAssignment.create({
            data: {
              projectId,
              workOrderId: key,
              laborUserId: worker,
              assignedById: owner,
              startsOn: new Date(date + "T00:00:00+05:30"),
            },
          });
        return jsonOk({ id: key });
      },
      { isolationLevel: "Serializable" },
    );
  } catch (e) {
    if (
      e &&
      typeof e === "object" &&
      "code" in e &&
      ["P2002", "P2034"].includes(String(e.code))
    )
      return jsonError("Another update was saved. Refresh the draft.", 409);
    return apiErrorResponse(e);
  }
}
