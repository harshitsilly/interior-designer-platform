"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { apiPost } from "@/components/dashboard/api-client";
import { FormDialog } from "@/components/dashboard/form-dialog";
import {
  ProjectsOverviewPage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function ContractorProjectsPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("PLANNING");
  const saving = useRef(false);
  const [created, setCreated] = useState<{ id: string; name: string } | null>(null);

  async function createProject() {
    if (saving.current) return;
    if (!name.trim()) throw new Error("Enter a project name.");
    saving.current = true;
    try {
      const body = { name: name.trim(), description: description.trim() || null, status };
      const project = await apiPost<{ id: string; name: string }, typeof body>(
        "/api/projects",
        body,
      );
      setCreated(project);
      setName("");
      setDescription("");
      setStatus("PLANNING");
      router.push(`/contractor/projects/${encodeURIComponent(project.id)}`);
    } finally {
      saving.current = false;
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/contractor" className="text-sm font-medium underline underline-offset-4">
          Site dashboard
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <RefreshButton />
          <FormDialog
            triggerLabel="Create project"
            title="Create project"
            submitLabel="Create project"
            onSubmit={createProject}
          >
            <label className="block space-y-1 text-sm">
              <span>Project name</span>
              <Input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Sector 150, Noida · 3 BHK"
              />
            </label>
            <label className="block space-y-1 text-sm">
              <span>Starting status</span>
              <Select value={status} onChange={(event) => setStatus(event.target.value)}>
                <option value="PLANNING">Planning</option>
                <option value="ACTIVE">Active</option>
                <option value="ON_HOLD">On hold</option>
              </Select>
            </label>
            <label className="block space-y-1 text-sm">
              <span>Scope of work (optional)</span>
              <Textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Modular kitchen, wardrobes and lighting"
              />
            </label>
          </FormDialog>
        </div>
      </div>
      {created && (
        <p role="status" className="text-sm">
          Project created.{" "}
          <Link href={`/contractor/projects/${encodeURIComponent(created.id)}`} className="underline">
            Open {created.name}
          </Link>
        </p>
      )}
      <ProjectsOverviewPage key={created?.id} canMutate />
    </div>
  );
}
