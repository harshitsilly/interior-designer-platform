import { EstimateStudio } from "@/components/dashboard/estimate-studio";
import { template } from "@/lib/quote";
export default function Demo() {
  return (
    <main className="mx-auto max-w-6xl p-2 sm:p-6">
      <EstimateStudio
        demo
        owner
        projects={[{ id: "demo", name: "Sector 150 · Noida" }]}
        initial={[
          {
            id: "sample",
            projectId: "demo",
            title: "4 BHK · Home interiors",
            scope: template(4),
            version: 1,
            status: "DRAFT",
            previous: null,
            response: "",
            updatedAt: "",
          },
        ]}
      />
    </main>
  );
}
