"use client";
import { CalendarPlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { apiGet, apiPost } from "./api-client";
import type { DayPlan, Proposal } from "@/lib/tomorrow";
import "./tomorrow.css";
import { SiteAction } from "./site-actions";
import { planUrl, selectedProject } from "./tomorrow-scope";

const api = "/api/tomorrow";
export function Tomorrow({
  project,
}: {
  project?: { id: string; name: string; status: string };
}) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const fromShortcut = () => {
      if (window.location.hash !== "#plan-tomorrow" || !trigger.current) return;
      // Consume once so refresh and subsequent choices cannot reopen a stale site.
      const { pathname, search } = window.location;
      window.history.replaceState(window.history.state, "", pathname + search);
      if (!dialog.current?.open) trigger.current.click();
    };
    fromShortcut();
    window.addEventListener("hashchange", fromShortcut);
    return () => window.removeEventListener("hashchange", fromShortcut);
  }, []);
  const [plan, setPlan] = useState<DayPlan | null>(null),
    [choice, selectSite] = useState("");
  const site = project?.id ?? choice;
  const [loading, load] = useState(false),
    [error, fail] = useState(""),
    [busy, setBusy] = useState("");
  const [message, say] = useState("");
  const selected = selectedProject(plan?.sites, project?.id, choice);
  async function open() {
    if (!dialog.current?.open) selectSite("");
    dialog.current?.showModal();
    if (project && project.status !== "ACTIVE") return;
    load(true);
    fail("");
    say("");
    setPlan(null);
    try {
      const data = await apiGet<DayPlan>(planUrl(project?.id));
      setPlan(data);
    } catch (e) {
      fail(e instanceof Error ? e.message : "Could not load the plan.");
    } finally {
      load(false);
    }
  }
  async function approve(item: Proposal, form: FormData) {
    if (!plan || !selected || busy) return;
    const title = String(form.get("title") || "").trim(),
      notes = String(form.get("notes") || "").trim(),
      worker = String(form.get("worker") || "");
    if (!title) {
      fail("Enter a work item.");
      return;
    }
    setBusy(item.key);
    fail("");
    say("");
    try {
      await apiPost(api, {
        date: plan.date,
        projectId: selected.id,
        key: item.key,
        kind: item.kind,
        original: JSON.stringify(item),
        title,
        notes,
        worker,
      });
      const person = plan.people.find((p) => p.id === worker);
      const team = person ? [person.name] : item.team;
      setPlan({
        ...plan,
        sites: plan.sites.map((s) =>
          s.id !== site
            ? s
            : {
                ...s,
                items: s.items.map((i) =>
                  i.key !== item.key
                    ? i
                    : {
                        ...i,
                        title,
                        notes,
                        team,
                        kind: "planned",
                        reason: "Approved for tomorrow",
                      },
                ),
              },
        ),
      });
      say(
        title +
          " approved" +
          (team.length ? " · " + team.join(", ") : " · Assign a worker later"),
      );
      router.refresh();
    } catch (e) {
      fail(
        e instanceof Error
          ? e.message
          : "Could not save. Check the work orders.",
      );
      dialog.current?.scrollTo(0, 0);
    } finally {
      setBusy("");
    }
  }
  const ready = (i: Proposal) => i.kind === "stage" || i.kind === "continue";
  return (
    <>
      <button ref={trigger} className="cs-btn in-plan" disabled={loading} onClick={open}>
        <CalendarPlus size={18} aria-hidden /> Plan tomorrow
      </button>
      <dialog
        className="next-day"
        aria-labelledby="tomorrow-title"
        ref={dialog}
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
      >
        <div className="nd-bar">
          <div>
            <small>
              {plan
                ? new Date(plan.date).toLocaleDateString("en-IN", {
                    timeZone: "UTC",
                    weekday: "long",
                    day: "numeric",
                    month: "short",
                  }) + " · IST"
                : "Site planning"}
            </small>
            <h2 id="tomorrow-title">Plan tomorrow</h2>
          </div>
          <button disabled={!!busy} onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
        {project && (
          <div className="nd-site">
            <small>Selected project</small>
            <strong>{project.name}</strong>
          </div>
        )}
        {project && project.status !== "ACTIVE" && (
          <>
            <p className="nd-warn">
              This project is in the{" "}
              {project.status.toLowerCase().replaceAll("_", " ")} stage. Automatic planning starts when the project is active.
            </p>
            {["PLANNING", "ON_HOLD"].includes(project.status) && (
              <p>
                Use Mark active on the project page when work is ready to start.
              </p>
            )}
            <a
              href={
                "/contractor/projects/" +
                encodeURIComponent(project.id) +
                "/work-orders"
              }
            >
              View this project's calendar and work orders →
            </a>
          </>
        )}
        {loading && <p role="status">Checking calendars and site updates…</p>}
        {error && (
          <p className="nd-warn" role="alert">
            {error}{" "}
            <button onClick={open} disabled={!!busy}>
              Refresh draft
            </button>
          </p>
        )}
        {message && (
          <p className="nd-ok" role="status">
            {message}
          </p>
        )}
        {plan && !selected && project && (
          <p role="status">
            No active plan is available for this flat. Check its status on the
            project page.
          </p>
        )}
        {plan &&
          !project &&
          (plan.sites.length === 0 ? (
            <p>Activate a project to get suggestions.</p>
          ) : (
            <label>
              Active project
              <select
                value={selected?.id ?? ""}
                disabled={!!busy}
                onChange={(e) => {
                  selectSite(e.target.value);
                  say("");
                  fail("");
                }}
              >
                <option value="">Choose a project</option>
                {plan.sites.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.items.filter(ready).length})
                  </option>
                ))}
              </select>
            </label>
          ))}
        {plan && selected && (
          <>
            <strong>
              {selected.items.filter(ready).length} to approve ·{" "}
              {selected.items.filter((i) => i.kind === "review").length} to
              check
            </strong>
            <p>Approve each task to save it. Closing discards unsaved edits.</p>
            {selected.note && <p className="nd-warn">{selected.note}</p>}
            <a
              href={
                "/contractor/projects/" +
                encodeURIComponent(site) +
                "/work-orders"
              }
            >
              Open site calendar and work orders →
            </a>
            {selected.items
              .filter((i) => i.kind === "review")
              .map((i) => (
                <div key={i.key} className="nd-warn">
                  <b>Check first · {i.title}</b>
                  <p>{i.reason}</p>
                </div>
              ))}
            {selected.items.filter(ready).map((i) => (
              <form
                key={site + i.key}
                onSubmit={(e) => {
                  e.preventDefault();
                  approve(i, new FormData(e.currentTarget));
                }}
              >
                <strong>
                  {i.kind === "stage"
                    ? "New work order"
                    : "Continue existing work"}
                </strong>
                <p>{i.reason}</p>
                <label>
                  Work item
                  <input
                    name="title"
                    required
                    maxLength={140}
                    defaultValue={i.title}
                  />
                </label>
                <label>
                  Instructions for workers
                  <textarea
                    rows={2}
                    maxLength={4000}
                    name="notes"
                    defaultValue={i.notes}
                    placeholder="Room, materials and what to finish"
                  />
                </label>
                {i.team.length ? (
                  <p>Keep assigned team · {i.team.join(", ")}</p>
                ) : (
                  <label>
                    Worker
                    <select name="worker" defaultValue="">
                      <option value="">Assign later</option>
                      {plan.people.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.name}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                <button className="cs-btn" disabled={!!busy}>
                  {busy === i.key
                    ? "Saving…"
                    : i.kind === "stage"
                      ? "Approve & create"
                      : "Approve & move to tomorrow"}
                </button>
              </form>
            ))}
            {selected.items
              .filter((i) => i.kind === "planned")
              .map((i) => (
                <div className="nd-ok" key={i.key}>
                  <b>{i.title}</b>
                  <p>
                    {i.reason} · {i.team.join(", ") || "Unassigned"}
                  </p>
                </div>
              ))}
          </>
        )}
        {!loading && !busy && plan && selected && (
          <div className="nd-manual">
            <SiteAction
              key={selected.id}
              kind="New work order"
              site={selected.id}
              plannedDay={plan.date}
              manual
            />
          </div>
        )}
      </dialog>
    </>
  );
}
