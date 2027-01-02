"use client";
import Link, { useLinkStatus } from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Building2,
  Bell,
  Sun,
  FolderClosed,
  Wallet,
  Search,
  Plus,
  LogOut,
  X,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  Mic,
  Paperclip,
  ArrowRight,
  ArrowLeftRight,
} from "lucide-react";
import "./contractor.css";
import "./workspace.css";

type Flat = { id: string; name: string };
type Mode =
  "Find anything" | "Add" | "Account" | "Switch flat" | "Choose a project";
type Launch = (mode: Mode, term?: string) => void;
const Tools = createContext<Launch>(() => {});
const root = "/contractor";
const searchText = (v: string) =>
  v
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, " ")
    .trim();
function Pending() {
  const { pending } = useLinkStatus();
  return pending ? (
    <span className="cs-spinner" role="status" aria-label="Opening" />
  ) : null;
}

export function SwitchFlat() {
  const launch = useContext(Tools);
  return (
    <button className="iw-quiet" onClick={() => launch("Switch flat")}>
      <ArrowLeftRight size={16} />
      Switch flat
    </button>
  );
}
type Dictation = {
  lang: string;
  start(): void;
  abort(): void;
  onresult: (e: {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  }) => void;
  onerror: () => void;
  onend: () => void;
};
export function AskInterior() {
  const launch = useContext(Tools),
    [query, setQuery] = useState(""),
    [listening, setListening] = useState(false),
    [hint, setHint] = useState("");
  const mic = useRef<Dictation | null>(null);
  useEffect(() => () => mic.current?.abort(), []);
  function dictate() {
    if (listening) {
      mic.current?.abort();
      return;
    }
    type Speech = new () => Dictation;
    const win = window as Window & {
      SpeechRecognition?: Speech;
      webkitSpeechRecognition?: Speech;
    };
    const API = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!API) {
      setHint("Use your keyboard’s microphone or type a request.");
      return;
    }
    const input = new API();
    mic.current = input;
    input.lang = navigator.language.startsWith("hi") ? "hi-IN" : "en-IN";
    input.onresult = (e) => {
      setQuery(e.results[0][0].transcript);
      setHint("Check the words, then tap the arrow to search.");
    };
    input.onerror = () =>
      setHint("Couldn’t hear you. Check microphone access or type instead.");
    input.onend = () => setListening(false);
    try {
      input.start();
      setHint("");
      setListening(true);
    } catch {
      setHint("Voice input unavailable. Type instead.");
    }
  }
  return (
    <>
      <form
        className="iw-ask"
        onSubmit={(e) => {
          e.preventDefault();
          mic.current?.abort();
          launch("Find anything", query);
        }}
      >
        <Sparkles size={22} />
        <input
          aria-label="Ask Interior"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={listening ? "Listening…" : "Find a project or task…"}
        />
        <button
          type="button"
          title="Scan a bill or upload a photo"
          aria-label="Add bill or photo"
          onClick={() => launch("Find anything", "bill")}
        >
          <Paperclip size={19} />
        </button>
        {query.trim() ? (
          <button className="iw-go" aria-label="Search">
            <ArrowRight size={20} />
          </button>
        ) : (
          <button
            type="button"
            className="iw-go"
            aria-label={listening ? "Stop listening" : "Speak a request"}
            onClick={dictate}
          >
            {listening ? <X /> : <Mic size={19} />}
          </button>
        )}
      </form>
      {hint && <small role="status">{hint}</small>}
    </>
  );
}
export function ProjectCards({
  items,
  filter = false,
}: {
  items: {
    id: string;
    name: string;
    status: string;
    detail: string;
    progress: number | null;
  }[];
  filter?: boolean;
}) {
  const [s, set] = useState("");
  const [compact, setCompact] = useState(false);
  const list = items.filter((p) =>
    searchText(p.name + " " + p.detail + " " + p.status).includes(
      searchText(s),
    ),
  );
  return (
    <>
      {filter && items.length > 0 && (
        <div className="in-filter"><label className="iw-search">
          <Search size={19} />
          <input
            aria-label="Find a project"
            placeholder="Search society, flat or status"
            value={s}
            onChange={(e) => set(e.target.value)}
          />
        </label><button type="button" aria-pressed={compact} onClick={()=>setCompact(!compact)}>{compact ? "Show cards" : "List view"}</button></div>
      )}
      {!list.length ? (
        <p>
          {s
            ? "No matching projects."
            : "No current projects. Use Add to start a flat."}
        </p>
      ) : (
        <div className={compact ? "iw-cards in-compact" : "iw-cards"}>
          {list.map((p) => (
            <Link
              className="iw-card"
              key={p.id}
              href={root + "/projects/" + encodeURIComponent(p.id)}
            >
              <div
                className={
                  "iw-photo iw-img" +
                  p.id
                    .split("")
                    .reduce((n, c) => (31 * n + c.charCodeAt(0)) % 4, 0)
                }
              >
                <span data-status={p.status}>{p.status.replaceAll("_", " ").toLowerCase()}</span>
              </div>
              <div>
                <strong>{p.name}</strong>
                <span>
                  {p.progress != null ? (
                    p.progress + "%"
                  ) : (
                    <ChevronRight size={18} />
                  )}
                </span>
              </div>
              <small>{p.detail}</small>{compact && <small>{p.status.toLowerCase().replaceAll("_", " ")}</small>}
              {p.progress != null && (
                <progress aria-label="Latest reported progress" max={100} value={p.progress} />
              )}
              <Pending />
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
export function ContractorShell({
  children,
  projects = [],
  owner = "Contractor",
}: {
  children: ReactNode;
  projects?: Flat[];
  owner?: string;
}) {
  const path = usePathname(),
    q = useSearchParams(),
    menu = useRef<HTMLDialogElement>(null);
  const match = path.match(/^\/contractor\/projects\/([^/]+)(?:\/([^/]+))?/);
  const segment = path.split("/")[2] || "",
    section = match?.[2] || "";
  const current =
    projects.find((p) => p.id === (match?.[1] || q.get("projectId")))?.id || "";
  const [mode, setMode] = useState<Mode>("Find anything"),
    [term, setTerm] = useState(""),
    [flat, setFlat] = useState(""),
    [choice, setChoice] = useState("");
  const active = !segment
    ? "Today"
    : ["money", "invoices", "estimates"].includes(segment) ||
        ["payments", "estimates"].includes(section)
      ? "Money"
      : segment === "subscription"
        ? ""
        : "Projects";
  const launch: Launch = (m, t = "") => {
    setMode(m);
    setTerm(t);
    setChoice("");
    menu.current?.scrollTo(0, 0);
    const hits = t
      ? projects.filter(
          (p) =>
            searchText(t).includes(searchText(p.name)) && p.name.length > 2,
        )
      : [];
    const found = hits.length === 1 ? hits[0] : undefined;
    setFlat(found ? found.id : current);
    menu.current?.showModal();
    if (m === "Find anything") menu.current?.querySelector("input")?.focus();
  };
  const close = () => menu.current?.close();
  const urlState = q.toString();
  useEffect(() => {
    close();
  }, [path, urlState]);
  useEffect(() => {
    if (mode === "Find anything" && menu.current?.open)
      menu.current.querySelector("input")?.focus();
  }, [mode]);
  const pick = projects.find((p) => p.id === flat);
  const id = encodeURIComponent(flat),
    base = root + "/projects/" + id,
    param = id ? "?projectId=" + id : "";
  const route = (local: string, global: string) =>
    flat ? base + "/" + local : root + "/" + global;
  const tools = [
    [
      "New flat",
      root + "/projects?create=1",
      "new project flat society onboard नया घर",
      1,
    ],
    [
      "New work order",
      flat ? base + "/work-orders?create=1" : "",
      "task assign labour काम",
      1,
    ],
    [
      "New estimate",
      flat ? base + "/estimates?create=1" : "",
      "quote boq quotation बजट",
      1,
    ],
    [
      "Bill or site photo",
      flat ? base + "/diary" : "",
      "camera upload scan receipt ocr diary बिल",
      1,
    ],
    [
      "Log an expense",
      flat ? root + "/money" + param + "#add-entry" : "",
      "cost spend spent खर्च",
      1,
    ],
    [
      "Record client receipt",
      flat ? root + "/money" + param + "&entry=receipt#add-entry" : "",
      "received paid payment पैसे",
      1,
    ],
    ["Invite a member", flat ? root + "/team" + param : "", "worker client team", 1],
    ["Plan tomorrow", (flat ? base : root) + "#plan-tomorrow", "schedule next day tomorrow कल"],
    ["Needs attention", root + "#attention", "issues pending decisions alerts"],
    [
      "Work orders & calendar",
      route("work-orders", "work-orders"),
      "tasks schedule site work काम",
    ],
    [
      "Worker updates",
      route("progress-updates", "progress-updates"),
      "daily progress update photos",
    ],
    ["Site diary & bills", route("diary", "diaries"), "notes images scan"],
    [
      "Inspect flat",
      flat ? "/survey-demo.html?project=" + id : "",
      "client brief audio video floor plan survey",
    ],
    [
      "Design Studio",
      route("floor-plan", "studio"),
      "furniture design 2d 3d layout",
    ],
    [
      "Materials",
      flat ? base + "/floor-plan?materials=1" : "",
      "catalogue laminate paint",
    ],
    ["Walkthrough", flat ? base + "/floor-plan?walk=1" : "", "cinematic tour"],
    ["Estimates", route("estimates", "estimates"), "quotes approvals"],
    [
      "Invoices & payments",
      route("payments", "invoices"),
      "due overdue pending payment collections बकाया",
    ],
    [
      "Expenses & profit",
      root + "/money" + param,
      "costs revenue margin receipts money",
    ],
    ["Client requests", root + "/improvement-requests" + param, "changes feedback"],
    [
      "Team & invitations",
      root + "/team" + param,
      "members users client invite",
    ],
    ["Assign workers", root + "/labor-assignments", "labour assignment"],
    [
      "Attendance",
      route("team", "attendance"),
      "check in register present हाजिरी",
    ],
    ["Subscription", root + "/subscription", "plan billing limits upgrade"],
  ] as const;
  const words = searchText(term)
    .split(" ")
    .filter(
      (s) =>
        s.length > 1 &&
        ![
          "the",
          "my",
          "for",
          "an",
          "to",
          "of",
          "on",
          "me",
          "how",
          "what",
          "is",
          "show",
        ].includes(s),
    );
  function score(s: string) {
    const name = searchText(s);
    return words.reduce((n, w) => n + (name.includes(w) ? w.length : 0), 0);
  }
  const actions = tools
    .filter((x) =>
      mode === "Add"
        ? x.length === 4
        : mode === "Account"
          ? x[0] === "Subscription"
          : mode === "Find anything" &&
            (!words.length || score(x[0] + " " + x[2])),
    )
    .filter(x => projects.length || x[1])
    .sort((a, b) => score(b[0] + " " + b[2]) - score(a[0] + " " + a[2]));
  function group(label:string) {
    if (["Subscription", "Needs attention", "Assign workers", "New flat"].includes(label)) return "Workspace";
    if (["Design Studio", "Inspect flat", "Materials", "Walkthrough"].includes(label)) return "Design";
    if (["Invite a member", "Team & invitations", "Attendance", "Worker updates", "Client requests"].includes(label)) return "People";
    if (/estimate|invoice|expense|receipt/i.test(label)) return "Money";
    return "Site";
  }
  const results = projects
    .filter((p) => !words.length || score(p.name))
    .sort((a, b) => score(b.name) - score(a.name));
  function switchTo(p: Flat) {
    const pid = encodeURIComponent(p.id),
      b = root + "/projects/" + pid;
    if (mode === "Choose a project" && choice === "New estimate") return b + "/estimates?create=1";
    if (mode === "Choose a project" && choice === "New work order") return b + "/work-orders?create=1";
    if (mode === "Choose a project" && choice === "Invite a member") return root + "/team?projectId=" + pid;
    if (mode === "Choose a project")
      return choice === "Inspect flat"
        ? "/survey-demo.html?project=" + pid
        : choice === "Bill or site photo"
          ? b + "/diary"
          : choice === "Materials" || choice === "Walkthrough"
            ? b +
              "/floor-plan?" +
              (choice === "Materials" ? "materials" : "walk") +
              "=1"
            : root +
              "/money?projectId=" +
              pid +
              (choice === "Record client receipt" ? "&entry=receipt" : "") +
              "#add-entry";
    if (mode === "Switch flat") {
      if (segment === "money" || segment === "team" || segment === "improvement-requests")
        return root + "/" + segment + "?projectId=" + pid;
      if (section) return b + "/" + section;
    }
    return b;
  }
  const nav = (
    <nav aria-label="Main">
      {(
        [
          ["Today", root, Sun],
          ["Projects", root + "/projects", FolderClosed],
          ["Money", root + "/money" + (current ? "?projectId=" + encodeURIComponent(current) : ""), Wallet],
        ] as const
      ).map(([title, url, Icon]) => (
        <Link
          key={title}
          href={url}
          aria-current={active === title ? "page" : undefined}
        >
          <Icon size={19} />
          {title}
          <Pending />
        </Link>
      ))}
    </nav>
  );
  const showFlats =
    mode === "Choose a project" ||
    mode === "Switch flat" ||
    (mode === "Find anything" && !!term);
  const row = (label: string, url: string) => {
    // A native fragment also fires hashchange on the current dashboard.
    if (url.endsWith("#plan-tomorrow")) {
      return (
        <a key={label} href={url} onClick={close}>
          {label}
          <ChevronRight />
        </a>
      );
    }
    const ext = url.includes("/floor-plan") || url.startsWith("/survey-demo");
    return url ? (
      <Link
        key={label}
        onClick={close}
        href={url}
        target={ext ? "_blank" : undefined}
        rel="noopener"
      >
        {label}
        {ext ? <ArrowUpRight /> : <ChevronRight />}
      </Link>
    ) : (
      <button
        key={label}
        onClick={() => {
          setMode("Choose a project");
          setChoice(label);
          setTerm("");
          menu.current?.scrollTo(0, 0);
        }}
      >
        {label}
        <ChevronRight />
      </button>
    );
  };
  return (
    <Tools.Provider value={launch}>
      <main className="cs iw">
        <div className="iw-top">
          <div className="iw-wrap">
            <Link className="iw-logo" href={root}>
              <Building2 size={31} />
              Interior
            </Link>
            {nav}
            <div className="iw-controls">
              <button
                aria-label="Find a tool or project"
                onClick={() => launch("Find anything")}
              >
                <Search size={20} />
              </button>
              <button aria-label="Add" className="iw-add" onClick={() => launch("Add")}>
                <Plus size={17} />
                <span>Add</span>
              </button>
              <Link
                className="iw-alert"
                href={root + "#attention"}
                aria-label="Needs attention"
              >
                <Bell size={19} />
              </Link>
              <button
                className="iw-account"
                onClick={() => launch("Account")}
                aria-label="Account and settings"
              >
                {owner
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join("")
                  .toUpperCase()}
              </button>
            </div>
          </div>
        </div>
        <div className="cs-body">
          <div className="cs-content">
            {current && (section || !match) && (
              <div className="iw-trail">
                <Link href={root + "/projects/" + encodeURIComponent(current)}>
                  ← Project overview
                </Link>
                <SwitchFlat />
              </div>
            )}
            {[
              "progress-updates",
              "invoices",
              "improvement-requests",
              "labor-assignments",
            ].includes(segment) || /\/(manage|register)$/.test(path) ? (
              <div className="cs-legacy">{children}</div>
            ) : (
              children
            )}
          </div>
        </div>
        <dialog
          className="iw-drawer"
          ref={menu}
          aria-label={mode}
          onClick={(e) => {
            if (e.target === menu.current) close();
          }}
        >
          <div>
            <header>
              <h2>{mode}</h2>
              <button aria-label="Close" onClick={close}>
                <X />
              </button>
            </header>
            {mode === "Account" ? (
              <p>{owner} · Contractor</p>
            ) : (
              <>
                {choice && <p>{choice}</p>}
                {mode !== "Add" && (
                  <label className="iw-search">
                    <Search size={18} />
                    <input
                      aria-label="Search"
                      placeholder="Search tools or society"
                      value={term}
                      onChange={(e) => setTerm(e.target.value)}
                    />
                  </label>
                )}
                {(mode === "Find anything" || mode === "Add") &&
                  projects.length > 0 && (
                    <label>
                      Working project
                      <select
                        value={pick?.id || ""}
                        onChange={(e) => setFlat(e.target.value)}
                      >
                        <option value="">{mode === "Add" ? "Choose a project" : "All projects"}</option>
                        {projects.map((p) => (
                          <option value={p.id} key={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
              </>
            )}
            <div className="iw-options">
              {showFlats &&
                results.map((p) => (
                  <Link key={p.id} onClick={close} href={switchTo(p)}>
                    {p.name}
                    <ChevronRight />
                  </Link>
                ))}
              {mode === "Find anything" ? ["Site", "Design", "Money", "People", "Workspace"].flatMap(name=>{
                const subset = actions.filter(([label])=>group(label)===name);
                return subset.length ? [<h3 className="in-drawer-label" key={name}>{name}</h3>, ...subset.map(([label,url])=>row(label,url))] : [];
              }) : actions.map(([label,url])=>row(label,url))}
              {mode === "Account" && (
                <button className="in-logout" onClick={() => signOut({ callbackUrl: "/" })}>
                  Sign out
                  <LogOut />
                </button>
              )}
              {!actions.length && !results.length && (
                <p>
                  {projects.length
                    ? "No matches. Try a shorter search."
                    : "Create a project to get started."}
                </p>
              )}
              {!projects.length &&
                !actions.length &&
                row("New flat", root + "/projects?create=1")}
            </div>
          </div>
        </dialog>
      </main>
    </Tools.Provider>
  );
}
