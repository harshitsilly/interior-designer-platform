"use client";
import { useState, useEffect, useRef } from "react";
import { apiPatch, apiPost } from "./api-client";
import {
  type Quote,
  type Project,
  type Scope,
  type Line,
  units,
  money,
  total,
  cost,
  template,
  differences,
  scope,
} from "@/lib/quote";
import "./estimates.css";
type Props = {
  projects: (Project & { bedrooms?: string })[];
  initial: Quote[];
  owner: boolean;
  create?: boolean;
  demo?: boolean;
};
type Action =
  | "save"
  | "share"
  | "changes"
  | "approve"
  | "revise"
  | "invoice"
  | "create";
const label: Record<string, string> = {
  DRAFT: "Private draft",
  SUBMITTED: "Awaiting approval",
  REJECTED: "Changes requested",
  APPROVED: "Approved",
};
export function EstimateStudio({
  projects,
  initial,
  owner,
  create = false,
  demo = false,
}: Props) {
  const [rows, setRows] = useState(initial);
  const [selected, setSelected] = useState<Quote | null>(initial[0] ?? null);
  const [room, setRoom] = useState(initial[0]?.scope.rooms[0] ?? "");
  const [preview, setPreview] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [reason, setReason] = useState("");
  const [editor, setEditor] = useState<Line | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const single = projects.length === 1 ? projects[0] : undefined;
  const [templateProject, setTemplateProject] = useState(single?.id || "");
  const selectedFlat = projects.find(p=>p.id===templateProject);
  const [mode, setMode] = useState("");
  useEffect(() => {
    if (create && owner && projects.length) {
      setMode("New estimate");
      dialog.current?.showModal();
    }
  }, [create, owner, projects.length]);
  const [problem, setProblem] = useState("");
  const q = selected;
  const editing = owner && q?.status === "DRAFT" && !preview;
  const previous = rows.find((r) => r.id === q?.previous);
  const next = rows.find((r) => r.previous === q?.id);
  const change = q && previous ? total(q.scope) - total(previous.scope) : 0;
  const project = (id: string) =>
    projects.find((p) => p.id === id)?.name ?? "Home";
  useEffect(() => {
    if (!dirty) return;
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  function open(r: Quote) {
    setSelected(r);
    setRoom(r.scope.rooms[0]);
    setPreview(false);
    setReason("");
    setDirty(false);
    setFeedback("");
  }
  function update(patch: Partial<Scope>) {
    if (!q) return;
    setSelected({ ...q, scope: { ...q.scope, ...patch } });
    setDirty(true);
    setFeedback("");
  }
  function modal(m: string, x: Line | null = null) {
    setMode(m);
    setProblem("");
    setEditor(x);
    dialog.current?.showModal();
  }
  async function run(action: Action, extra: Record<string, unknown> = {}) {
    if (busy) return;
    setBusy(true);
    setFeedback("");
    setProblem("");
    try {
      let updated: Quote;
      if (action === "create") {
        updated = demo
          ? {
              id: crypto.randomUUID(),
              projectId: String(extra.projectId),
              title: String(extra.title),
              scope: template(Number(extra.bedrooms)),
              version: 1,
              previous: null,
              response: "",
              updatedAt: "",
              status: "DRAFT",
            }
          : await apiPost("/api/estimates", extra);
      } else {
        if (!q) return;
        const fields =
          action === "save"
            ? { title: q.title, scope: q.scope }
            : action === "changes"
              ? { reason }
              : {};
        if (demo) {
          updated = { ...q };
          if (action === "revise")
            updated = {
              ...q,
              id: crypto.randomUUID(),
              scope: { ...q.scope, change: "" },
              previous: q.id,
              version: q.version + 1,
              status: "DRAFT",
              response: "",
            };
          if (action === "share") updated.status = "SUBMITTED";
        } else
          updated = await apiPatch(
            "/api/estimates/" + encodeURIComponent(q.id),
            { action, stamp: q.updatedAt, ...fields },
          );
      }
      setRows((old) => [updated, ...old.filter((r) => r.id !== updated.id)]);
      open(updated);
      dialog.current?.close();
      setFeedback(
        action === "invoice"
          ? "Draft created. Open Invoices to review."
          : action === "share"
            ? demo
              ? "Demo snapshot saved. Nothing sent."
              : "Shared in the client’s project account."
            : demo
              ? "Saved for this session."
              : "Saved.",
      );
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Could not save. Try again.";
      setProblem(msg);
      setFeedback(msg);
    } finally {
      setBusy(false);
    }
  }
  function submit(data: FormData) {
    const str = (key: string) => String(data.get(key) ?? "").trim();
    if (mode === "New estimate") {
      if (!str("title")) return setProblem("Enter a title.");
      return void run("create", {
        projectId: str("projectId"),
        title: str("title"),
        bedrooms: Number(str("bedrooms")),
      });
    }
    if (!q) return;
    if (mode === "Add room" || mode === "Copy room") {
      const name = str("name");
      if (
        !name ||
        q.scope.rooms.some((r) => r.toLowerCase() === name.toLowerCase())
      )
        return setProblem("Choose a unique room name.");
      const copies =
        mode === "Copy room"
          ? q.scope.lines
              .filter((l) => l.room === room)
              .map((l) => ({ ...l, id: crypto.randomUUID(), room: name }))
          : [];
      update({
        rooms: [...q.scope.rooms, name],
        lines: [...q.scope.lines, ...copies],
      });
      setRoom(name);
    } else {
      const x: Line = {
        id: editor?.id ?? crypto.randomUUID(),
        name: str("name"),
        spec: str("spec"),
        unit: str("unit") as Line["unit"],
        room,
        qty: Number(str("qty")),
        rate: Number(str("rate")),
      };
      const lines = editor
        ? q.scope.lines.map((l) => (l.id === x.id ? x : l))
        : [...q.scope.lines, x];
      if (
        !scope.safeParse({ ...q.scope, lines }).success ||
        !Number.isFinite(cost(x))
      )
        return setProblem("Check the item name, quantity and rate.");
      update({ lines });
    }
    dialog.current?.close();
  }
  const amount = q ? total(q.scope) : 0;
  const valid =
    !!q &&
    q.title.trim() &&
    amount > 0 &&
    amount <= 999999999999 &&
    q.scope.lines.every((l) => cost(l) > 0) &&
    (!previous || q.scope.change.trim());
  return (
    <div className="studio">
      <header>
        <div>
          <small>
            {demo
              ? "SAMPLE · RESETS ON RELOAD"
              : owner
                ? "CONTRACTOR"
                : "CLIENT"}
          </small>
          <h1>Home estimates</h1>
        </div>
        {owner && projects.length > 0 && (
          <button
            className="accent"
            disabled={busy || dirty}
            onClick={() => {setTemplateProject(single?.id || "");modal("New estimate")}}
          >
            + New estimate
          </button>
        )}
      </header>
      {rows.length > 0 && (
        <label>
          Estimate & version
          <select
            disabled={dirty || busy}
            value={q?.id}
            onChange={(e) => open(rows.find((r) => r.id === e.target.value)!)}
          >
            {rows.map((r) => (
              <option key={r.id} value={r.id}>
                {project(r.projectId)} · {r.title} · V{r.version} ·{" "}
                {label[r.status]}
              </option>
            ))}
          </select>
        </label>
      )}
      {!q && (
        <p>
          {!owner
            ? "Your estimates will appear here when shared."
            : projects.length
              ? "Create a draft from a home template or start blank."
              : "Create a project in Projects first."}
        </p>
      )}
      {q && (
        <fieldset disabled={busy}>
          <div className="strip">
            <b>{project(q.projectId)}</b>
            <span>
              {preview ? "Draft · Client preview" : label[q.status]} · V{q.version}
            </span>
          </div>
          {editing ? (
            <label>
              Estimate title
              <input
                maxLength={120}
                value={q.title}
                onChange={(e) => {
                  setSelected({ ...q, title: e.target.value });
                  setDirty(true);
                  setFeedback("");
                }}
              />
            </label>
          ) : (
            <h2>{q.title}</h2>
          )}
          {q.scope.design && <details key={q.id} className="my-3">
            <summary style={{cursor:"pointer",fontWeight:650}}>View 3D design · {q.scope.design.length} spaces</summary>
            <p>Approval covers this design snapshot and the estimate. Check all measurements on site.</p>
            <iframe loading="lazy" src="/walk.html" title="Design walkthrough" style={{width:"100%",height:"min(65vh,600px)",border:0}} onLoad={e=>e.currentTarget.contentWindow?.postMessage({tour:q.scope.design},window.location.origin)}/>
          </details>}
          {q.response && (
            <p className="note">
              {q.status === "APPROVED"
                ? "Approved"
                : "Client feedback · " + q.response}
            </p>
          )}
          {previous && (
            <div className="note">
              <b>
                V{previous.version} {money(total(previous.scope))} → V
                {q.version} {money(amount)} ({change > 0 ? "+" : ""}
                {money(change)})
              </b>
              {previous.status === "REJECTED" && editing && (
                <p>Client requested · {previous.response}</p>
              )}
              {differences(q.scope, previous.scope).map((d, i) => (
                <p key={i}>{d}</p>
              ))}
              {editing ? (
                <label>
                  Revision reason and timeline impact
                  <textarea
                    maxLength={1000}
                    value={q.scope.change}
                    onChange={(e) => update({ change: e.target.value })}
                  />
                </label>
              ) : (
                <p>{q.scope.change}</p>
              )}
            </div>
          )}
          <div className="layout">
            <div>
              {editing && (
                <nav>
                  {q.scope.rooms.map((r) => (
                    <button
                      key={r}
                      aria-pressed={r === room}
                      onClick={() => setRoom(r)}
                    >
                      {r}
                    </button>
                  ))}
                  <button onClick={() => modal("Add room")}>+ Room</button>
                </nav>
              )}
              {q.scope.rooms
                .filter((r) =>
                  editing
                    ? r === room
                    : q.scope.lines.some((l) => l.room === r),
                )
                .map((r) => {
                  const lines = q.scope.lines.filter((l) => l.room === r);
                  return (
                    <article key={r}>
                      <header>
                        <h2>{r} <small>{lines.length} {lines.length === 1 ? "item" : "items"}</small></h2>
                        <b>{money(total({ ...q.scope, lines }))}</b>
                      </header>
                      {lines.map((l) => (
                        <div className="item" key={l.id}>
                          <div>
                            <b>{l.name}</b>
                            <p>{l.spec}</p>
                          </div>
                          <span>
                            {l.qty} {l.unit === "unit" ? "" : l.unit} × {money(Math.round(l.rate * 100))}
                          </span>
                          <b>{money(cost(l))}</b>
                          {editing && (
                            <button onClick={() => modal("Edit item", l)}>
                              Edit
                            </button>
                          )}
                        </div>
                      ))}
                      {editing && (
                        <header>
                          <button
                            className="accent"
                            onClick={() => modal("Add item")}
                          >
                            + Add item
                          </button>
                          <button onClick={() => modal("Copy room")}>
                            Copy room
                          </button>
                          {!lines.length && q.scope.rooms.length > 1 && (
                            <button
                              onClick={() => {
                                const rooms = q.scope.rooms.filter(
                                  (x) => x !== r,
                                );
                                update({ rooms });
                                setRoom(rooms[0]);
                              }}
                            >
                              Remove empty room
                            </button>
                          )}
                        </header>
                      )}
                    </article>
                  );
                })}
              {editing ? (
                <label>
                  Scope, taxes & exclusions
                  <textarea
                    maxLength={4000}
                    value={q.scope.terms}
                    onChange={(e) => update({ terms: e.target.value })}
                  />
                </label>
              ) : (
                <p style={{ whiteSpace: "pre-wrap" }}>{q.scope.terms}</p>
              )}
            </div>
            <aside>
              <small>ESTIMATE TOTAL</small>
              <h2>{money(amount)}</h2>
              {q.scope.rooms.map((r) => (
                <header key={r}>
                  <span>{r}</span>
                  <b>
                    {money(
                      total({
                        ...q.scope,
                        lines: q.scope.lines.filter((l) => l.room === r),
                      }),
                    )}
                  </b>
                </header>
              ))}
              {editing && (
                <p>
                  Check sample rates and quantities before sharing. Zero rates
                  are allowed in drafts only.
                </p>
              )}
            </aside>
          </div>
          {!owner && q.status === "SUBMITTED" && !next && (
            <label>
              Requested changes
              <textarea
                maxLength={1000}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </label>
          )}
          {!editing&&<div className="exports">
<button type="button" onClick={()=>window.print()}>Print / Save PDF</button>
{owner&&!demo&&q.status!=="DRAFT"&&!next&&<a target="_blank" rel="noreferrer" href={"https://wa.me/?text="+encodeURIComponent(project(q.projectId)+" · "+q.title+" · V"+q.version+" · "+label[q.status]+" · "+money(amount)+"\nPlease check your project account for details.")}>WhatsApp summary ↗</a>}</div>}
<footer>
            <b>
              {money(amount)} {dirty ? "· Unsaved" : ""}
            </b>
            {editing && (
              <>
                <button
                  disabled={!dirty}
                  onClick={() => {
                    if (confirm("Discard unsaved changes?"))
                      open(rows.find((r) => r.id === q.id)!);
                  }}
                >
                  Discard
                </button>
                <button
                  className="accent"
                  disabled={!q.title.trim()}
                  onClick={() => run("save")}
                >
                  Save draft
                </button>
                <button
                  disabled={dirty || !valid}
                  onClick={() => setPreview(true)}
                >
                  Client preview
                </button>
              </>
            )}
            {preview && (
              <>
                <button onClick={() => setPreview(false)}>Back to draft</button>
                <button
                  className="accent"
                  onClick={() => {
                    if (
                      demo ||
                      confirm(
                        "Share this exact version with the project client?",
                      )
                    )
                      run("share");
                  }}
                >
                  {demo ? "Freeze demo version" : "Share with client"}
                </button>
              </>
            )}
            {next && (
              <button onClick={() => open(next)}>Open V{next.version}</button>
            )}
            {owner && !next && ["SUBMITTED", "REJECTED"].includes(q.status) && (
              <button className="accent" onClick={() => run("revise")}>
                Create revision
              </button>
            )}
            {!owner && !next && q.status === "SUBMITTED" && (
              <>
                <button
                  disabled={!reason.trim()}
                  onClick={() => run("changes")}
                >
                  Request changes
                </button>
                <button
                  className="accent"
                  disabled={!!reason.trim()}
                  onClick={() => {
                    if (
                      confirm(
                        (q.scope.design ? "Approve design and estimate V" : "Approve V") + q.version + " for " + money(amount) + "?",
                      )
                    )
                      run("approve");
                  }}
                >
                  {q.scope.design ? "Approve design & estimate V" : "Approve V"}{q.version}
                </button>
              </>
            )}
            {owner && q.status === "APPROVED" && !demo && (
              <button
                onClick={() => {
                  if (confirm("Create a draft invoice for the full amount?"))
                    run("invoice");
                }}
              >
                Create draft invoice
              </button>
            )}
            {editing && !valid && (
              <small>
                Enter a title, price all items and explain any revision before
                previewing.
              </small>
            )}
            <span role="status">{busy ? "Saving…" : feedback}</span>
          </footer>
        </fieldset>
      )}
      <dialog ref={dialog} onClose={() => setMode("")}>
        <form
          key={mode + (editor?.id ?? "")}
          onSubmit={(e) => {
            e.preventDefault();
            submit(new FormData(e.currentTarget));
          }}
        >
          <h2>{mode}</h2>
          {mode === "New estimate" ? (
            <>
              <label>
                Project
                <select name="projectId" required value={templateProject} onChange={e=>setTemplateProject(e.target.value)}>
                  <option value="" disabled>Choose a project</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Title
                <input
                  required
                  name="title"
                  maxLength={120}
                  placeholder="Complete home interiors"
                />
              </label>
              <label>
                Template
                <select name="bedrooms" key={templateProject} defaultValue={selectedFlat?.bedrooms || "0"}>
                  {[4, 3, 2, 0].map((n) => (
                    <option key={n} value={n}>
                      {n
                        ? n + " BHK · " + money(total(template(n))) + " sample"
                        : "Blank"}
                    </option>
                  ))}
                </select>
              </label>
              <p>
                Templates use illustrative prices. Edit them before sharing.
              </p>
            </>
          ) : mode.endsWith("room") ? (
            <label>
              New room name
              <input name="name" maxLength={120} required />
            </label>
          ) : (
            <>
              <label>
                Item
                <input
                  name="name"
                  maxLength={120}
                  defaultValue={editor?.name}
                  required
                />
              </label>
              <label>
                Finish / specification
                <input
                  name="spec"
                  maxLength={500}
                  defaultValue={editor?.spec}
                />
              </label>
              <label>
                Quantity
                <input
                  name="qty"
                  type="number"
                  inputMode="decimal"
                  min=".01"
                  max="100000"
                  step=".01"
                  defaultValue={editor?.qty ?? 1}
                  required
                />
              </label>
              <label>
                Unit
                <select name="unit" defaultValue={editor?.unit}>
                  {units.map((u) => (
                    <option key={u}>{u}</option>
                  ))}
                </select>
              </label>
              <label>
                Client rate (₹)
                <input
                  name="rate"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step=".01"
                  defaultValue={editor?.rate ?? 0}
                  required
                />
              </label>
              {editor && q && (
                <button
                  type="button"
                  onClick={() => {
                    if (confirm("Remove this item?")) {
                      update({
                        lines: q.scope.lines.filter((x) => x.id !== editor.id),
                      });
                      dialog.current?.close();
                    }
                  }}
                >
                  Remove item
                </button>
              )}
            </>
          )}
          <p role="alert">{problem}</p>
          <header>
            <button type="button" onClick={() => dialog.current?.close()}>
              Cancel
            </button>
            <button className="accent" disabled={busy}>
              {mode === "New estimate" ? "Create draft" : "Apply"}
            </button>
          </header>
        </form>
      </dialog>
    </div>
  );
}
