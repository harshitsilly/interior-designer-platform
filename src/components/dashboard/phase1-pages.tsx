"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import {
  apiGet,
  apiPatch,
  apiPost,
  type PaginatedItems,
  toQueryString,
} from "@/components/dashboard/api-client";
import { FormDialog } from "@/components/dashboard/form-dialog";
import { MediaUpload } from "@/components/dashboard/media-upload";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { StatusFilter } from "@/components/dashboard/status-filter";
import {
  ATTENDANCE_STATUSES,
  ESTIMATE_STATUSES,
  IMPROVEMENT_REQUEST_STATUSES,
  INVOICE_STATUSES,
  LABOR_ASSIGNMENT_STATUSES,
  PROJECT_STATUSES,
  WORK_ORDER_STATUSES,
} from "@/components/dashboard/types";
import { VoiceMemoField } from "@/components/dashboard/voice-memo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type Project = {
  id: string;
  name: string;
  description: string | null;
  status: (typeof PROJECT_STATUSES)[number];
};

type Estimate = {
  id: string;
  projectId: string;
  title: string;
  notes: string | null;
  amount: string | number;
  status: (typeof ESTIMATE_STATUSES)[number];
};

type Invoice = {
  id: string;
  projectId: string;
  estimateId: string | null;
  title: string;
  notes: string | null;
  amount: string | number;
  status: (typeof INVOICE_STATUSES)[number];
};

type WorkOrder = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  voiceMemoUrl: string | null;
  status: (typeof WORK_ORDER_STATUSES)[number];
};

type LaborAssignment = { project:{name:string};laborUser:{name:string};workOrder:{title:string}|null;
  id: string;
  projectId: string;
  workOrderId: string | null;
  laborUserId: string;
  notes: string | null;
  status: (typeof LABOR_ASSIGNMENT_STATUSES)[number];
};

type LaborUser = {
  id: string;
  name: string;
};

type Attendance = {
  id: string;
  projectId: string;
  laborUserId: string;
  date: string;
  status: (typeof ATTENDANCE_STATUSES)[number];
  checkInAt: string | null;
  checkOutAt: string | null;
  notes: string | null;
};

type ProgressUpdate = {
  id: string;
  projectId: string;
  workOrderId: string | null;
  message: string;
  percentComplete: number | null;
  mediaUrl: string | null;
};

type ImprovementRequest = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  mediaUrl: string | null;
  status: (typeof IMPROVEMENT_REQUEST_STATUSES)[number];
  response: string | null;
};

type ToastTone = "success" | "error";

function useList<T>(url: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const response = await apiGet<PaginatedItems<T>>(url);
        if (mounted) setData(response.items);
      } catch (err) {
        if (mounted)
          setError(err instanceof Error ? err.message : "Failed to load");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void load();
    return () => {
      mounted = false;
    };
  }, [url]);

  return { data, loading, error };
}

function SectionHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}

function EmptyState({ text }: { text: string }) {
  return <p className="text-sm text-neutral-500">{text}</p>;
}

function ActionToast({
  message,
  tone = "success",
}: {
  message: string;
  tone?: ToastTone;
}) {
  return (
    <div
      className={
        tone === "success"
          ? "rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
          : "rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
      }
    >
      {message}
    </div>
  );
}

function throwIf(condition: boolean, message: string) {
  if (condition) throw new Error(message);
}

export function ProjectsOverviewPage({
  canMutate = false,
}: { canMutate?: boolean } = {}) {
  const [status, setStatus] = useState("");
  const query = useMemo(() => toQueryString({ status }), [status]);
  const { data, loading, error } = useList<Project>(`/api/projects${query}`);

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Projects Overview"
        description="Track projects with status filters and quick progress context."
      />
      <Card>
        <CardContent>
          <StatusFilter
            value={status}
            statuses={PROJECT_STATUSES}
            onChange={setStatus}
          />
          {loading ? <p className="text-sm">Loading...</p> : null}
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          {!loading && !error && data.length === 0 ? (
            <EmptyState text="No projects found" />
          ) : null}
          <div className="space-y-2">
            {data.map((project) => (
              <div
                key={project.id}
                className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800"
              >
                <div className="flex items-center justify-between gap-2">
                  <Link
                    className="font-medium underline"
                    href={`/${canMutate ? "contractor" : "user"}/projects/${encodeURIComponent(project.id)}`}
                  >
                    {project.name}
                  </Link>
                  <StatusBadge status={project.status} />
                </div>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  {project.description ?? "No description"}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function EstimatesPage({ canMutate }: { canMutate: boolean }) {
  const [status, setStatus] = useState("");
  const query = useMemo(() => toQueryString({ status }), [status]);
  const { data, loading, error } = useList<Estimate>(`/api/estimates${query}`);

  // Fetch projects for dropdown
  const {
    data: projects,
    loading: projectsLoading,
    error: projectsError,
  } = useList<Project>("/api/projects?limit=100");

  const [projectId, setProjectId] = useState("");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [amount, setAmount] = useState("");
  const [newStatus, setNewStatus] =
    useState<(typeof ESTIMATE_STATUSES)[number]>("DRAFT");
  const [editId, setEditId] = useState("");
  const [toast, setToast] = useState<{
    message: string;
    tone: ToastTone;
  } | null>(null);

  async function createEstimate() {
    throwIf(!projectId.trim(), "Project ID is required");
    throwIf(!title.trim(), "Title is required");
    throwIf(!amount.trim(), "Amount is required");
    const amountNumber = Number(amount);
    throwIf(
      Number.isNaN(amountNumber) || amountNumber <= 0,
      "Amount must be greater than 0",
    );

    await apiPost("/api/estimates", {
      projectId: projectId.trim(),
      title: title.trim(),
      notes: notes || null,
      amount: amountNumber,
      status: newStatus,
    });

    setToast({ message: "Estimate created successfully.", tone: "success" });
    setTimeout(() => window.location.reload(), 450);
  }

  async function updateEstimate() {
    throwIf(!editId.trim(), "Estimate ID is required");
    if (amount.trim()) {
      const amountNumber = Number(amount);
      throwIf(
        Number.isNaN(amountNumber) || amountNumber <= 0,
        "Amount must be greater than 0",
      );
    }

    await apiPatch(`/api/estimates/${editId}`, {
      title: title || undefined,
      notes: notes || undefined,
      amount: amount ? Number(amount) : undefined,
      status: newStatus,
    });

    setToast({ message: "Estimate updated successfully.", tone: "success" });
    setTimeout(() => window.location.reload(), 450);
  }

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Estimates"
        description="List, create, and edit estimates with status tracking."
      />
      <Card>
        <CardContent className="space-y-4">
          {toast ? (
            <ActionToast message={toast.message} tone={toast.tone} />
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <StatusFilter
              value={status}
              statuses={ESTIMATE_STATUSES}
              onChange={setStatus}
            />
            {canMutate ? (
              <>
                <FormDialog
                  triggerLabel="Create estimate"
                  title="Create Estimate"
                  onSubmit={createEstimate}
                >
                  {projectsLoading ? (
                    <p className="text-sm text-neutral-500">
                      Loading projects...
                    </p>
                  ) : projectsError ? (
                    <p className="text-sm text-red-600">{projectsError}</p>
                  ) : (
                    <Select
                      value={projectId}
                      onChange={(e) => setProjectId(e.target.value)}
                      required
                    >
                      <option value="">Select Project</option>
                      {projects.map((project) => (
                        <option key={project.id} value={project.id}>
                          {project.name}
                        </option>
                      ))}
                    </Select>
                  )}
                  <Input
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                  <Input
                    placeholder="Amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                  <Textarea
                    placeholder="Notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                  <Select
                    value={newStatus}
                    onChange={(e) =>
                      setNewStatus(
                        e.target.value as (typeof ESTIMATE_STATUSES)[number],
                      )
                    }
                  >
                    {ESTIMATE_STATUSES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </FormDialog>
                <FormDialog
                  triggerLabel="Edit estimate"
                  title="Edit Estimate"
                  onSubmit={updateEstimate}
                >
                  <Input
                    placeholder="Estimate ID"
                    value={editId}
                    onChange={(e) => setEditId(e.target.value)}
                    required
                  />
                  <Input
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                  <Input
                    placeholder="Amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                  <Textarea
                    placeholder="Notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                  <Select
                    value={newStatus}
                    onChange={(e) =>
                      setNewStatus(
                        e.target.value as (typeof ESTIMATE_STATUSES)[number],
                      )
                    }
                  >
                    {ESTIMATE_STATUSES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </FormDialog>
              </>
            ) : null}
          </div>
          {loading ? <p className="text-sm">Loading estimates...</p> : null}
          {error ? <ActionToast message={error} tone="error" /> : null}
          {!loading && !error && data.length === 0 ? (
            <EmptyState text="No estimates found" />
          ) : null}
          <div className="space-y-2">
            {data.map((row) => (
              <div
                key={row.id}
                className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800"
              >
                <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                  <p className="font-medium">{row.title}</p>
                  <StatusBadge status={row.status} />
                </div>
                <p className="text-sm">Amount: {String(row.amount)}</p>
                <p className="text-xs text-neutral-500">ID: {row.id}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function InvoicesPage({ canMutate }: { canMutate: boolean }) {
  const [status, setStatus] = useState("");
  const query = useMemo(() => toQueryString({ status }), [status]);
  const { data, loading, error } = useList<Invoice>(`/api/invoices${query}`);

  // Fetch projects for dropdown
  const {
    data: projects,
    loading: projectsLoading,
    error: projectsError,
  } = useList<Project>("/api/projects?limit=100");

  const [projectId, setProjectId] = useState("");
  const [estimateId, setEstimateId] = useState("");
 const {data:approved}=useList<Estimate & {version:number}>("/api/estimates?status=APPROVED&limit=100&projectId="+encodeURIComponent(projectId||"none"))
  const [editId, setEditId] = useState("");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [amount, setAmount] = useState("");
  const [newStatus, setNewStatus] =
    useState<(typeof INVOICE_STATUSES)[number]>("DRAFT");
  const [toast, setToast] = useState<{
    message: string;
    tone: ToastTone;
  } | null>(null);

  async function createInvoice() {
    throwIf(!projectId.trim(), "Project ID is required");
    throwIf(!title.trim(), "Title is required");
    throwIf(!amount.trim(), "Amount is required");
    const amountNumber = Number(amount);
    throwIf(
      Number.isNaN(amountNumber) || amountNumber <= 0,
      "Amount must be greater than 0",
    );

    await apiPost("/api/invoices", {
      projectId: projectId.trim(),
      estimateId: estimateId || null,
      title: title.trim(),
      notes: notes || null,
      amount: amountNumber,
      status: newStatus,
    });

    setToast({ message: "Invoice created successfully.", tone: "success" });
    setTimeout(() => window.location.reload(), 450);
  }

  async function updateInvoice() {
    throwIf(!editId.trim(), "Invoice ID is required");
    if (amount.trim()) {
      const amountNumber = Number(amount);
      throwIf(
        Number.isNaN(amountNumber) || amountNumber <= 0,
        "Amount must be greater than 0",
      );
    }

    await apiPatch(`/api/invoices/${editId}`, {
      title: title || undefined,
      notes: notes || undefined,
      amount: amount ? Number(amount) : undefined,
      estimateId: estimateId || null,
      status: newStatus,
    });

    setToast({ message: "Invoice updated successfully.", tone: "success" });
    setTimeout(() => window.location.reload(), 450);
  }

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Invoices"
        description="List, create, and edit invoices with status tracking."
      />
      <Card>
        <CardContent className="space-y-4">
          {toast ? (
            <ActionToast message={toast.message} tone={toast.tone} />
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <StatusFilter
              value={status}
              statuses={INVOICE_STATUSES}
              onChange={setStatus}
            />
            {canMutate ? (
              <>
                <FormDialog
                  triggerLabel="Create invoice"
                  title="Create Invoice"
                  onSubmit={createInvoice}
                >
                  {projectsLoading ? (
                    <p className="text-sm text-neutral-500">
                      Loading projects...
                    </p>
                  ) : projectsError ? (
                    <p className="text-sm text-red-600">{projectsError}</p>
                  ) : (
                    <Select
                      value={projectId}
                      onChange={e=>{setProjectId(e.target.value);setEstimateId("")}}
                      required
                    >
                      <option value="">Select Project</option>
                      {projects.map((project) => (
                        <option key={project.id} value={project.id}>
                          {project.name}
                        </option>
                      ))}
                    </Select>
                  )}
                  <Select aria-label="Approved estimate" value={estimateId} onChange={e=>setEstimateId(e.target.value)}><option value="">Approved estimate (optional)</option>{approved.filter(a=>a.projectId===projectId).map(a=><option key={a.id} value={a.id}>{a.title} · V{a.version}</option>)}</Select>
                  <Input
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                  <Input
                    placeholder="Amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                  <Textarea
                    placeholder="Notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                  <Select
                    value={newStatus}
                    onChange={(e) =>
                      setNewStatus(
                        e.target.value as (typeof INVOICE_STATUSES)[number],
                      )
                    }
                  >
                    {INVOICE_STATUSES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </FormDialog>
                <FormDialog
                  triggerLabel="Edit invoice"
                  title="Edit Invoice"
                  onSubmit={updateInvoice}
                >
                  <Select value={editId} required aria-label="Choose invoice" onChange={e=>{
 const invoice=data.find(x=>x.id===e.target.value);setEditId(e.target.value)
 setProjectId(invoice?.projectId||"");setEstimateId(invoice?.estimateId||"");setTitle(invoice?.title||"");setAmount(String(invoice?.amount??""));setNotes(invoice?.notes||"");setNewStatus(invoice?.status||"DRAFT")
 }}><option value="">Choose invoice</option>{data.map(i=><option value={i.id} key={i.id}>{projects.find(p=>p.id===i.projectId)?.name} · {i.title} · ₹{Number(i.amount).toLocaleString("en-IN")}</option>)}</Select>
                  <Select aria-label="Approved estimate" value={estimateId} onChange={e=>setEstimateId(e.target.value)}><option value="">Approved estimate (optional)</option>{approved.filter(a=>a.projectId===projectId).map(a=><option key={a.id} value={a.id}>{a.title} · V{a.version}</option>)}</Select>
                  <Input
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                  <Input
                    placeholder="Amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                  <Textarea
                    placeholder="Notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                  <Select
                    value={newStatus}
                    onChange={(e) =>
                      setNewStatus(
                        e.target.value as (typeof INVOICE_STATUSES)[number],
                      )
                    }
                  >
                    {INVOICE_STATUSES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </FormDialog>
              </>
            ) : null}
          </div>
          {loading ? <p className="text-sm">Loading invoices...</p> : null}
          {error ? <ActionToast message={error} tone="error" /> : null}
          {!loading && !error && data.length === 0 ? (
            <EmptyState text="No invoices found" />
          ) : null}
          <div className="space-y-2">
            {data.map((row) => (
              <div
                key={row.id}
                className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800"
              >
                <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                  <p className="font-medium">{row.title}</p>
                  <StatusBadge status={row.status} />
                </div>
                <p className="text-sm">Amount: {String(row.amount)}</p>
                <p>{projects.find(p=>p.id===row.projectId)?.name}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function WorkOrdersPage({
  canMutate,
  voiceReadOnly = false,
}: {
  canMutate: boolean;
  voiceReadOnly?: boolean;
}) {
  const [status, setStatus] = useState("");
  const query = useMemo(() => toQueryString({ status }), [status]);
  const { data, loading, error } = useList<WorkOrder>(
    `/api/work-orders${query}`,
  );

  // Fetch projects for dropdown
  const {
    data: projects,
    loading: projectsLoading,
    error: projectsError,
  } = useList<Project>("/api/projects?limit=100");

  const [projectId, setProjectId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [voiceMemoUrl, setVoiceMemoUrl] = useState("");
  const [newStatus, setNewStatus] =
    useState<(typeof WORK_ORDER_STATUSES)[number]>("OPEN");
  const [toast, setToast] = useState<{
    message: string;
    tone: ToastTone;
  } | null>(null);

  async function createWorkOrder() {
    throwIf(!projectId.trim(), "Project ID is required");
    throwIf(!title.trim(), "Title is required");
    throwIf(!description.trim(), "Description is required");

    await apiPost("/api/work-orders", {
      projectId: projectId.trim(),
      title: title.trim(),
      description: description.trim(),
      voiceMemoUrl: voiceMemoUrl || null,
      status: newStatus,
    });

    setToast({ message: "Work order created successfully.", tone: "success" });
    setTimeout(() => window.location.reload(), 450);
  }

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Work Orders"
        description="Track work orders and voice memo attachments."
      />
      <Card>
        <CardContent className="space-y-4">
          {toast ? (
            <ActionToast message={toast.message} tone={toast.tone} />
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <StatusFilter
              value={status}
              statuses={WORK_ORDER_STATUSES}
              onChange={setStatus}
            />
            {canMutate ? (
              <FormDialog
                triggerLabel="Create work order"
                title="Create Work Order"
                onSubmit={createWorkOrder}
              >
                {projectsLoading ? (
                  <p className="text-sm text-neutral-500">
                    Loading projects...
                  </p>
                ) : projectsError ? (
                  <p className="text-sm text-red-600">{projectsError}</p>
                ) : (
                  <Select
                    value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    required
                  >
                    <option value="">Select Project</option>
                    {projects.map((project) => (
                      <option key={project.id} value={project.id}>
                        {project.name}
                      </option>
                    ))}
                  </Select>
                )}
                <Input
                  placeholder="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
                <Textarea
                  placeholder="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
                <VoiceMemoField
                  value={voiceMemoUrl}
                  onChange={setVoiceMemoUrl}
                  canEdit
                />
                <Select
                  value={newStatus}
                  onChange={(e) =>
                    setNewStatus(
                      e.target.value as (typeof WORK_ORDER_STATUSES)[number],
                    )
                  }
                >
                  {WORK_ORDER_STATUSES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </Select>
              </FormDialog>
            ) : null}
          </div>
          {loading ? <p className="text-sm">Loading work orders...</p> : null}
          {error ? <ActionToast message={error} tone="error" /> : null}
          {!loading && !error && data.length === 0 ? (
            <EmptyState text="No work orders found" />
          ) : null}
          <div className="space-y-2">
            {data.map((row) => (
              <div
                key={row.id}
                className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800"
              >
                <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                  <p className="font-medium">{row.title}</p>
                  <StatusBadge status={row.status} />
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {row.description}
                </p>
                <VoiceMemoField
                  value={row.voiceMemoUrl ?? ""}
                  onChange={() => undefined}
                  canEdit={!voiceReadOnly}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function LaborAssignmentsPage() {
  const [status, setStatus] = useState("");
  const query = useMemo(() => toQueryString({ status }), [status]);
  const { data, loading, error } = useList<LaborAssignment>(
    `/api/labor-assignments${query}`,
  );

  // Fetch projects and labor users for dropdowns
  const {
    data: projects,
    loading: projectsLoading,
    error: projectsError,
  } = useList<Project>("/api/projects?limit=100");
  const {
    data: laborUsers,
    loading: laborLoading,
    error: laborError,
  } = useList<LaborUser>("/api/labor?role=LABOR");

  const [projectId, setProjectId] = useState("");
  const [workOrderId, setWorkOrderId] = useState("");
 const {data:orders}=useList<WorkOrder>("/api/work-orders?limit=100&projectId="+encodeURIComponent(projectId||"none"))
  const [laborUserId, setLaborUserId] = useState("");
  const [notes, setNotes] = useState("");
  const [newStatus, setNewStatus] =
    useState<(typeof LABOR_ASSIGNMENT_STATUSES)[number]>("ASSIGNED");
  const [toast, setToast] = useState<{
    message: string;
    tone: ToastTone;
  } | null>(null);

  async function createAssignment() {
    throwIf(!projectId.trim(), "Project ID is required");
    throwIf(!laborUserId.trim(), "Labor User ID is required");

    await apiPost("/api/labor-assignments", {
      projectId: projectId.trim(),
      workOrderId: workOrderId || null,
      laborUserId: laborUserId.trim(),
      notes: notes || null,
      status: newStatus,
    });

    setToast({
      message: "Labor assignment created successfully.",
      tone: "success",
    });
    setTimeout(() => window.location.reload(), 450);
  }

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Labor Assignments"
        description="Create and track labor allocations by project/work order."
      />
      <Card>
        <CardContent className="space-y-4">
          {toast ? (
            <ActionToast message={toast.message} tone={toast.tone} />
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <StatusFilter
              value={status}
              statuses={LABOR_ASSIGNMENT_STATUSES}
              onChange={setStatus}
            />
            <FormDialog
              triggerLabel="Create assignment"
              title="Create Labor Assignment"
              onSubmit={createAssignment}
            >
              {projectsLoading ? (
                <p className="text-sm text-neutral-500">Loading projects...</p>
              ) : projectsError ? (
                <p className="text-sm text-red-600">{projectsError}</p>
              ) : (
                <Select
                  value={projectId}
                  onChange={e=>{setProjectId(e.target.value);setWorkOrderId("")}}
                  required
                >
                  <option value="">Select Project</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </Select>
              )}
              <Select aria-label="Work order" value={workOrderId} onChange={e=>setWorkOrderId(e.target.value)}>
 <option value="">Whole site · no work order</option>
 {orders.filter(o=>o.projectId===projectId).map(o=><option key={o.id} value={o.id}>{o.title}</option>)}</Select>
              {laborLoading ? (
                <p className="text-sm text-neutral-500">
                  Loading labor users...
                </p>
              ) : laborError ? (
                <p className="text-sm text-red-600">{laborError}</p>
              ) : (
                <Select
                  value={laborUserId}
                  onChange={(e) => setLaborUserId(e.target.value)}
                  required
                >
                  <option value="">Select Labor User</option>
                  {laborUsers.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </Select>
              )}
              <Textarea
                placeholder="Notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <Select
                value={newStatus}
                onChange={(e) =>
                  setNewStatus(
                    e.target
                      .value as (typeof LABOR_ASSIGNMENT_STATUSES)[number],
                  )
                }
              >
                {LABOR_ASSIGNMENT_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </FormDialog>
          </div>
          {loading ? (
            <p className="text-sm">Loading labor assignments...</p>
          ) : null}
          {error ? <ActionToast message={error} tone="error" /> : null}
          {!loading && !error && data.length === 0 ? (
            <EmptyState text="No labor assignments found" />
          ) : null}
          <div className="space-y-2">
            {data.map((row) => (
              <div
                key={row.id}
                className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800"
              >
                <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                  <p className="font-medium">{row.laborUser.name}</p>
                  <StatusBadge status={row.status} />
                </div>
                <p className="text-xs text-neutral-500">
                  {row.project.name} · {row.workOrder?.title || "Whole site"}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function AttendancePage({
  contractorMode,
}: {
  contractorMode: boolean;
}) {
  const [status, setStatus] = useState("");
  const query = useMemo(() => toQueryString({ status }), [status]);
  const { data, loading, error } = useList<Attendance>(
    `/api/attendance${query}`,
  );

  // Fetch projects and labor users for dropdowns
  const {
    data: projects,
    loading: projectsLoading,
    error: projectsError,
  } = useList<Project>("/api/projects?limit=100");
  const {
    data: laborUsers,
    loading: laborLoading,
    error: laborError,
  } = useList<LaborUser>("/api/labor?role=LABOR");

  const [projectId, setProjectId] = useState("");
  const [laborUserId, setLaborUserId] = useState("");
  const [date, setDate] = useState("");
  const [entryStatus, setEntryStatus] =
    useState<(typeof ATTENDANCE_STATUSES)[number]>("PRESENT");
  const [notes, setNotes] = useState("");
  const [checkInAt, setCheckInAt] = useState("");
  const [checkOutAt, setCheckOutAt] = useState("");
  const [toast, setToast] = useState<{
    message: string;
    tone: ToastTone;
  } | null>(null);

  async function markAttendance() {
    throwIf(!projectId.trim(), "Project ID is required");
    throwIf(!laborUserId.trim(), "Labor User ID is required");
    throwIf(!date.trim(), "Date is required");

    await apiPost("/api/attendance", {
      projectId: projectId.trim(),
      laborUserId: laborUserId.trim(),
      date,
      status: entryStatus,
      notes: notes || null,
      checkInAt: checkInAt || null,
      checkOutAt: checkOutAt || null,
    });

    setToast({ message: "Attendance saved successfully.", tone: "success" });
    setTimeout(() => window.location.reload(), 450);
  }

  return (
    <div className="space-y-4">
      <SectionHeader
        title={contractorMode ? "Attendance Overview" : "Attendance Marking"}
        description="Mark and review attendance per project and labor."
      />
      <Card>
        <CardContent className="space-y-4">
          {toast ? (
            <ActionToast message={toast.message} tone={toast.tone} />
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <StatusFilter
              value={status}
              statuses={ATTENDANCE_STATUSES}
              onChange={setStatus}
            />
            <FormDialog
              triggerLabel={
                contractorMode ? "Mark attendance" : "Mark my attendance"
              }
              title="Attendance Entry"
              onSubmit={markAttendance}
            >
              {projectsLoading ? (
                <p className="text-sm text-neutral-500">Loading projects...</p>
              ) : projectsError ? (
                <p className="text-sm text-red-600">{projectsError}</p>
              ) : (
                <Select
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  required
                >
                  <option value="">Select Project</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </Select>
              )}
              {laborLoading ? (
                <p className="text-sm text-neutral-500">
                  Loading labor users...
                </p>
              ) : laborError ? (
                <p className="text-sm text-red-600">{laborError}</p>
              ) : (
                <Select
                  value={laborUserId}
                  onChange={(e) => setLaborUserId(e.target.value)}
                  required
                >
                  <option value="">Select Labor User</option>
                  {laborUsers.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </Select>
              )}
              <Input
                placeholder="Date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
              <Input
                placeholder="Check-in"
                type="datetime-local"
                value={checkInAt}
                onChange={(e) => setCheckInAt(e.target.value)}
              />
              <Input
                placeholder="Check-out"
                type="datetime-local"
                value={checkOutAt}
                onChange={(e) => setCheckOutAt(e.target.value)}
              />
              <Textarea
                placeholder="Notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <Select
                value={entryStatus}
                onChange={(e) =>
                  setEntryStatus(
                    e.target.value as (typeof ATTENDANCE_STATUSES)[number],
                  )
                }
              >
                {ATTENDANCE_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </FormDialog>
          </div>
          {loading ? <p className="text-sm">Loading attendance...</p> : null}
          {error ? <ActionToast message={error} tone="error" /> : null}
          {!loading && !error && data.length === 0 ? (
            <EmptyState text="No attendance records found" />
          ) : null}
          <div className="space-y-2">
            {data.map((row) => (
              <div
                key={row.id}
                className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800"
              >
                <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                  <p className="font-medium">
                    Project {row.projectId} • Labor {row.laborUserId}
                  </p>
                  <StatusBadge status={row.status} />
                </div>
                <p className="text-xs text-neutral-500">Date: {row.date}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function ProgressUpdatesPage({ canCreate }: { canCreate: boolean }) {
  const { data, loading, error } = useList<ProgressUpdate>(
    "/api/progress-updates",
  );

  // Fetch projects for dropdown
  const {
    data: projects,
    loading: projectsLoading,
    error: projectsError,
  } = useList<Project>("/api/projects?limit=100");

  const [projectId, setProjectId] = useState("");
  const [workOrderId, setWorkOrderId] = useState("");
 const {data:orders}=useList<WorkOrder>("/api/work-orders?limit=100&projectId="+encodeURIComponent(projectId||"none"))
  const [message, setMessage] = useState("");
  const [percentComplete, setPercentComplete] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [toast, setToast] = useState<{
    message: string;
    tone: ToastTone;
  } | null>(null);

  async function createProgress() {
    throwIf(!projectId.trim(), "Project ID is required");
    throwIf(!message.trim(), "Message is required");
    if (percentComplete.trim()) {
      const value = Number(percentComplete);
      throwIf(Number.isNaN(value), "Percent complete must be a number");
      throwIf(
        value < 0 || value > 100,
        "Percent complete must be between 0 and 100",
      );
    }

    await apiPost("/api/progress-updates", {
      projectId: projectId.trim(),
      workOrderId: workOrderId || null,
      message: message.trim(),
      percentComplete: percentComplete ? Number(percentComplete) : null,
      mediaUrl: mediaUrl || null,
    });

    setToast({
      message: "Progress update created successfully.",
      tone: "success",
    });
    setTimeout(() => window.location.reload(), 450);
  }

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Progress Updates"
        description="Track project progress with percentage and media uploads."
      />
      <Card>
        <CardContent className="space-y-4">
          {toast ? (
            <ActionToast message={toast.message} tone={toast.tone} />
          ) : null}
          {canCreate ? (
            <FormDialog
              triggerLabel="Create progress update"
              title="Create Progress Update"
              onSubmit={createProgress}
            >
              {projectsLoading ? (
                <p className="text-sm text-neutral-500">Loading projects...</p>
              ) : projectsError ? (
                <p className="text-sm text-red-600">{projectsError}</p>
              ) : (
                <Select
                  value={projectId}
                  onChange={e=>{setProjectId(e.target.value);setWorkOrderId("")}}
                  required
                >
                  <option value="">Select Project</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </Select>
              )}
              <Select aria-label="Work order" value={workOrderId} onChange={e=>setWorkOrderId(e.target.value)}>
 <option value="">Whole site · no work order</option>
 {orders.filter(o=>o.projectId===projectId).map(o=><option key={o.id} value={o.id}>{o.title}</option>)}</Select>
              <Textarea
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
              <Input
                placeholder="Percent complete (0-100)"
                type="number"
                value={percentComplete}
                onChange={(e) => setPercentComplete(e.target.value)}
              />
              <MediaUpload value={mediaUrl} onChange={setMediaUrl} />
            </FormDialog>
          ) : null}
          {loading ? (
            <p className="text-sm">Loading progress updates...</p>
          ) : null}
          {error ? <ActionToast message={error} tone="error" /> : null}
          {!loading && !error && data.length === 0 ? (
            <EmptyState text="No progress updates found" />
          ) : null}
          <div className="space-y-2">
            {data.map((row) => (
              <div
                key={row.id}
                className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800"
              >
                <p className="font-medium">{row.message}</p>
                <p className="text-xs text-neutral-500">
                  {projects.find(p=>p.id===row.projectId)?.name||"Site update"}{row.percentComplete!=null?" · "+row.percentComplete+"% complete":""}
                </p>
                {row.mediaUrl ? (
                  <div className="mt-2">
                    {row.mediaUrl.startsWith("/api/worker-media/") ? (
                      row.mediaUrl.includes("-voice?") ? (
                        <audio
                          aria-label="Worker voice note"
                          controls
                          preload="none"
                          src={row.mediaUrl}
                          className="w-full max-w-sm"
                        />
                      ) : (
                        <a
                          href={row.mediaUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium underline"
                        >
                          Open site photo
                        </a>
                      )
                    ) : (
                      /^https:\/\//i.test(row.mediaUrl)?<a href={row.mediaUrl} target="_blank" rel="noreferrer" className="underline">Open attachment ↗</a>:null
                    )}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function ImprovementRequestsPage({
  canCreate,
  canEdit,
}: {
  canCreate: boolean;
  canEdit: boolean;
}) {
  const params = useSearchParams();
  const scoped = usePathname().startsWith("/contractor/") ? params.get("projectId") || "" : "";
  return <RequestList key={scoped} scoped={scoped} canCreate={canCreate} canEdit={canEdit} />;
}
function RequestList({scoped,canEdit,canCreate}:{scoped:string;canEdit:boolean;canCreate:boolean}) {
  const [status, setStatus] = useState("");
  const query = useMemo(() => toQueryString({ status, projectId: scoped }), [status, scoped]);
  const { data, loading, error } = useList<ImprovementRequest>(
    `/api/improvement-requests${query}`,
  );

  // Fetch projects for dropdown
  const {
    data: projects,
    loading: projectsLoading,
    error: projectsError,
  } = useList<Project>("/api/projects?limit=100");

  const [projectId, setProjectId] = useState(scoped);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [newStatus, setNewStatus] =
    useState<(typeof IMPROVEMENT_REQUEST_STATUSES)[number]>("OPEN");
  const [editId, setEditId] = useState("");
  const [response, setResponse] = useState("");
  const [toast, setToast] = useState<{
    message: string;
    tone: ToastTone;
  } | null>(null);

  async function createRequest() {
    throwIf(!projectId.trim(), "Project ID is required");
    throwIf(!title.trim(), "Title is required");
    throwIf(!description.trim(), "Description is required");

    await apiPost("/api/improvement-requests", {
      projectId: projectId.trim(),
      title: title.trim(),
      description: description.trim(),
      mediaUrl: mediaUrl || null,
      status: newStatus,
    });

    setToast({
      message: "Improvement request created successfully.",
      tone: "success",
    });
    setTimeout(() => window.location.reload(), 450);
  }

  async function updateRequest() {
    throwIf(!data.some(row=>row.id===editId && (!scoped || row.projectId===scoped)), "Select a request from this list.");

    await apiPatch(`/api/improvement-requests/${editId}`, {
      title: title || undefined,
      description: description || undefined,
      mediaUrl: mediaUrl || undefined,
      status: newStatus,
      response: response || undefined,
    });

    setToast({
      message: "Improvement request updated successfully.",
      tone: "success",
    });
    setTimeout(() => window.location.reload(), 450);
  }

  return (
    <div className="space-y-4">
      <SectionHeader
        title={scoped ? (projects.find(p=>p.id===scoped)?.name || "Selected flat") + " · Client requests" : "Improvement Requests"}
        description="Raise and track improvements with status and media."
      />
      {scoped && <Link href="/contractor/improvement-requests">All project requests →</Link>}
      <Card>
        <CardContent className="space-y-4">
          {toast ? (
            <ActionToast message={toast.message} tone={toast.tone} />
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <StatusFilter
              value={status}
              statuses={IMPROVEMENT_REQUEST_STATUSES}
              onChange={setStatus}
            />
            {canCreate ? (
              <FormDialog
                triggerLabel="Create request"
                title="Create Improvement Request"
                onSubmit={createRequest}
              >
                {projectsLoading ? (
                  <p className="text-sm text-neutral-500">
                    Loading projects...
                  </p>
                ) : projectsError ? (
                  <p className="text-sm text-red-600">{projectsError}</p>
                ) : (
                  <Select
                    disabled={!!scoped} value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    required
                  >
                    <option value="">Select Project</option>
                    {projects.filter(p=>!scoped || p.id===scoped).map((project) => (
                      <option key={project.id} value={project.id}>
                        {project.name}
                      </option>
                    ))}
                  </Select>
                )}
                <Input
                  placeholder="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
                <Textarea
                  placeholder="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
                <MediaUpload value={mediaUrl} onChange={setMediaUrl} />
                <Select
                  value={newStatus}
                  onChange={(e) =>
                    setNewStatus(
                      e.target
                        .value as (typeof IMPROVEMENT_REQUEST_STATUSES)[number],
                    )
                  }
                >
                  {IMPROVEMENT_REQUEST_STATUSES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </Select>
              </FormDialog>
            ) : null}
            {canEdit && data.length > 0 ? (
              <FormDialog
                triggerLabel="Edit request"
                title="Edit Improvement Request"
                onSubmit={updateRequest}
              >
                <Select aria-label="Request" required value={editId} onChange={e=>{
                  const row=data.find(r=>r.id===e.target.value);
                  setEditId(row?.id||"");setTitle(row?.title||"");setDescription(row?.description||"");
                  setResponse(row?.response||"");setMediaUrl(row?.mediaUrl||"");setNewStatus(row?.status||"OPEN");
                }}>
                  <option value="">Select request</option>
                  {data.map(row=><option key={row.id} value={row.id}>{row.title} · {row.id.slice(-6)}</option>)}
                </Select>
                <Input
                  placeholder="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <Textarea
                  placeholder="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <MediaUpload value={mediaUrl} onChange={setMediaUrl} />
                <Textarea
                  placeholder="Response"
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                />
                <Select
                  value={newStatus}
                  onChange={(e) =>
                    setNewStatus(
                      e.target
                        .value as (typeof IMPROVEMENT_REQUEST_STATUSES)[number],
                    )
                  }
                >
                  {IMPROVEMENT_REQUEST_STATUSES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </Select>
              </FormDialog>
            ) : null}
          </div>
          {loading ? (
            <p className="text-sm">Loading improvement requests...</p>
          ) : null}
          {error ? <ActionToast message={error} tone="error" /> : null}
          {!loading && !error && data.length === 0 ? (
            <EmptyState text="No improvement requests found" />
          ) : null}
          <div className="space-y-2">
            {data.map((row) => (
              <div
                key={row.id}
                className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800"
              >
                <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                  <p className="font-medium">{row.title}</p>
                  <StatusBadge status={row.status} />
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {row.description}
                </p>
                <p className="text-sm">{projects.find(p=>p.id===row.projectId)?.name} · {row.id.slice(-6)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function ContractorControls() {
  return null;
}

export function RefreshButton() {
  return (
    <Button variant="outline" onClick={() => window.location.reload()}>
      Refresh
    </Button>
  );
}
