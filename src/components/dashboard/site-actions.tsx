"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { apiPatch, apiPost } from "./api-client";
import Link from "next/link";
import { SocietyField } from "./society-field";
type Choice = { id: string; name: string };
export function SiteAction({
  kind,
  sites = [],
  people = [],
  site,
  order,
  flagged = false,
  inspect = false,
  plannedDay = "",
  workTitle = "",
  auto = false,
}: {
  kind:
    | "New project"
    | "New work order"
    | "Assign labour"
    | "Mark active"
    | "Flag duplicate"
    | "Check in";
  sites?: Choice[];
  people?: Choice[];
  site?: string;
  order?: string;
  flagged?: boolean;
  inspect?: boolean;
  plannedDay?: string;
  workTitle?: string;
  auto?: boolean;
}) {
  const router = useRouter(),
    dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const label = workTitle ? 'Create work order' : plannedDay ? "Plan tomorrow" : inspect ? "New flat" : flagged ? "Undo flag" : kind;
  const attach = (node: HTMLDialogElement | null) => {
    dialog.current = node;
    if (auto && node && !node.open && !node.dataset.opened) {
      node.dataset.opened = "1";
      node.showModal();
    }
  };
  async function submit(data: FormData) {
    if (busy) return;
    setBusy(true);
    setError("");
    const value = (key: string) => String(data.get(key) || "").trim();
    const projectId = site || value("site");
    try {
      let destination = "";
      switch (kind) {
        case "New project": {
          const p = await apiPost<
            { id: string },
            { name: string; description: string; status: string }
          >("/api/projects", {
            name: value("title"),
            description: [
              value("society"),
              value("unit"),
              value("area") && value("area") + " sq ft",
              value("description"),
            ]
              .filter(Boolean)
              .join("\n"),
            status: value("status"),
          });
          if (inspect || value("startInspection")) {
            window.location.assign("/survey-demo.html?project=" + encodeURIComponent(p.id));
            return;
          }
          destination = "/contractor/projects/" + encodeURIComponent(p.id);
          break;
        }
        case "New work order":
          await apiPost("/api/work-orders", {
            projectId,
            title: value("title"),
            description: (value("planned") ? `[Planned ${value("planned")}] ` : "") + value("description"),
          });
          destination =
            "/contractor/projects/" +
            encodeURIComponent(projectId) +
            "/work-orders";
          break;
        case "Mark active":
          await apiPatch("/api/projects/" + encodeURIComponent(projectId), {
            status: "ACTIVE",
          });
          break;
        default:
          await apiPost("/api/site-action", {
            kind,
            projectId,
            order,
            worker: value("worker"),
            flagged,
          });
      }
      dialog.current?.close();
      dialog.current?.querySelector("form")?.reset();
      if (destination) router.push(destination);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please retry.");
    } finally {
      setBusy(false);
    }
  }
  const person = kind === "Assign labour" || kind === "Check in";
  const missing =
    (person && !people.length) ||
    (kind === "New work order" && !site && !sites.length);
  return (
    <>
      <button className="cs-btn" onClick={() => dialog.current?.showModal()}>
        {label}
      </button>
      <dialog className="cs-modal" ref={attach}>
        <form
          onSubmit={(ev) => {
            ev.preventDefault();
            submit(new FormData(ev.currentTarget));
          }}
        >
          <h2>{label}</h2>
          {kind === "New work order" &&
            !site &&
            (sites.length ? (
              <label>
                Project
                <select required name="site">
                  {sites.map((p) => (
                    <option value={p.id} key={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <Link href="/contractor/projects?create=1">
                Create a project first
              </Link>
            ))}
          {kind==="New work order" && <label>Work date (IST)<input name="planned" type="date" required={!!plannedDay} defaultValue={plannedDay}/></label>}
          {kind.startsWith("New") && (
            <>
              <label>
                {kind === "New project" ? "Project name" : "Work item"}
                <input defaultValue={workTitle} name="title" required maxLength={140} />
              </label>
              <label>
                {kind === "New project"
                  ? "Scope (optional)"
                  : "Work instructions"}
                <textarea
                  name="description"
                  required={kind === "New work order"}
                />
              </label>
            </>
          )}
          {kind === "New project" && (
            <>
              <SocietyField />
              {!inspect && <label><input type="checkbox" name="startInspection" defaultChecked /> Open flat inspection after creating</label>}
              <label>
                Tower, flat &amp; floor
                <input
                  name="unit"
                  maxLength={90}
                  placeholder="Tower B, 702 · 7th floor"
                />
              </label>
              <label>
                Area (sq ft)
                <input type="number" min="1" name="area" inputMode="numeric" />
              </label>
            </>
          )}
          {kind === "New project" && (
            <label>
              Starting status
              <select name="status">
                <option value="PLANNING">Planning</option>
                <option value="ACTIVE">Active</option>
                <option value="ON_HOLD">On hold</option>
              </select>
            </label>
          )}
          {person &&
            (people.length ? (
              <label>
                Worker
                <select required name="worker">
                  {people.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <Link href="/contractor/team">
                No workers available. Invite a team member
              </Link>
            ))}
          {kind === "Mark active" && (
            <p>
              Make this project visible to workers with current assignments?
            </p>
          )}
          {kind === "Flag duplicate" && (
            <p>
              {flagged
                ? "Remove this review flag?"
                : "Flag this order for review? Work and attendance records will be preserved."}
            </p>
          )}
          {error && <p role="alert">{error}</p>}
          <div className="cs-row">
            <button
              type="button"
              className="cs-btn"
              onClick={() => dialog.current?.close()}
            >
              Cancel
            </button>
            {!missing && (
              <button disabled={busy} className="cs-btn">
                {busy ? "Saving…" : plannedDay ? "Schedule work" : inspect ? "Create & inspect flat" : "Confirm"}
              </button>
            )}
          </div>
        </form>
      </dialog>
    </>
  );
}
