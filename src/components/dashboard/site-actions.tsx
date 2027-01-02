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
  siteName,
  order,
  flagged = false,
  inspect = false,
  plannedDay = "",
  manual = false,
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
  siteName?: string;
  order?: string;
  flagged?: boolean;
  inspect?: boolean;
  plannedDay?: string;
  manual?: boolean;
  workTitle?: string;
  auto?: boolean;
}) {
  const router = useRouter(),
    dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const label = manual ? "Add work manually" : workTitle ? 'Create work order' : plannedDay ? "Plan tomorrow" : kind==="New project" ? "New flat" : flagged ? "Undo flag" : kind;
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
            { id: string;canDesign:boolean },
            { name: string; description: string; status: string }
          >("/api/projects", {
            name: value("title") || [value("society").split(",")[0],value("unit"),value("bhk")&&value("bhk")+" BHK"].filter(Boolean).join(" · ").slice(0,140)||"New flat",
            description: [
              value("society").slice(0,160),
              value("bhk")&&"Flat type: "+value("bhk")+" BHK",
              value("unit"),
              value("area") && value("area") + " sq ft",
              value("source")==="irish-ab-1590" && "Layout selected: Irish Pearls A–B, 1,590 sq ft reference",
              value("description"),
            ]
              .filter(Boolean)
              .join("\n"),
            status: "PLANNING",
          });
          const search=new URLSearchParams({project:p.id});
          if(value("source"))search.set("layout",value("source"));
          window.location.assign(p.canDesign?"/survey-demo.html?"+search.toString():"/contractor/projects/"+encodeURIComponent(p.id));
          return;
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
      <dialog className={kind==="New project"?"cs-modal cs-flat":"cs-modal"} aria-label={label} ref={attach}>
        <form
          onSubmit={(ev) => {
            ev.preventDefault();
            submit(new FormData(ev.currentTarget));
          }}
        >
          <h2>{label}</h2>
          {siteName && <strong className="in-context">{siteName}</strong>}
          {kind === "New work order" &&
            !site &&
            (sites.length ? (
              <label>
                Project
                <select required name="site" defaultValue="">
                  <option value="" disabled>Choose a project</option>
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
          {kind === "New project" && (
            <>
              <SocietyField inspect={inspect} />
              <div className="cs-flat-pair">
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
              </div>
              <details>
                <summary>Project name &amp; scope (optional)</summary>
                <label>Project name<input name="title" maxLength={140} placeholder="Use the flat details" /></label>
                <label>Scope<textarea name="description" rows={2} /></label>
              </details>
            </>
          )}
          {kind === "New work order" && (
            <>
              <label>
                Work item
                <input defaultValue={workTitle} name="title" required maxLength={140} />
              </label>
              <label>
                Work instructions
                <textarea
                  name="description"
                  required={kind === "New work order"}
                />
              </label>
            </>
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
              <Link href={site ? "/contractor/team?projectId="+encodeURIComponent(site) : "/contractor/team"}>
                No workers available. Invite a team member
              </Link>
            ))}
          {kind === "Mark active" && (
            <p>
              Activating this flat enables daily reports and planning suggestions. Assigned workers will see their work. You still approve each new task.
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
          <div className="cs-row cs-submit">
            <button
              type="button"
              className="cs-btn"
              onClick={() => dialog.current?.close()}
            >
              Cancel
            </button>
            {!missing && (
              <button disabled={busy} className="cs-btn">
                {busy ? "Saving…" : plannedDay ? "Schedule work" : kind==="New project" ? (inspect?"Create & inspect flat":"Create project") : "Confirm"}
              </button>
            )}
          </div>
        </form>
      </dialog>
    </>
  );
}

