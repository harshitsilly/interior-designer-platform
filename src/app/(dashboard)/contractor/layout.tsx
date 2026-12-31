import { Suspense, type ReactNode } from "react";
import { ContractorShell } from "@/components/dashboard/contractor-shell";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";
export default async function ContractorLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const projects = await prisma.project.findMany({
    where: { contractorId: user.id },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
  return (
    <Suspense
      fallback={
        <div role="status" className="p-6">
          Opening workspace…
        </div>
      }
    >
      <ContractorShell
        owner={user.name?.trim() || "Contractor"}
        projects={projects}
      >
        {children}
      </ContractorShell>
    </Suspense>
  );
}
