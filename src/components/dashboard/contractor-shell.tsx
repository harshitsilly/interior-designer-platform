"use client";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useRef, type ReactNode } from "react";
import {
  House, FolderOpen, ClipboardList, FileText, Users, Wallet,
  UserPlus, Plus, Menu, LogOut, Building2, X,
  DraftingCompass, CreditCard, Camera,
} from "lucide-react";
import "./contractor.css";

const sections = [
  ["", "Home", House, [""]],
  ["projects", "Projects", FolderOpen, ["projects", "work-orders", "progress-updates", "diaries", "improvement-requests"]],
  ["studio", "Design studio", DraftingCompass, ["studio"]],
  ["team", "Team", Users, ["team", "labor-assignments", "attendance", "users"]],
  ["money", "Finance", Wallet, ["money", "estimates", "invoices"]],
  ["subscription", "Subscription", CreditCard, ["subscription"]],
] as const;
type Entry = (typeof sections)[number];
const tabs: Record<string, readonly (readonly [string, string])[]> = {
  projects: [["projects","All projects"],["work-orders","Work orders"],["progress-updates","Site updates"],["diaries","Site diaries"],["improvement-requests","Client requests"]],
  team: [["team","Members & invites"],["attendance","Attendance"],["labor-assignments","Assignments"]],
  money: [["money","Expenses & profit"],["estimates","Estimates"],["invoices","Invoices"]],
};

function NavigationStatus() {
  const { pending } = useLinkStatus();
  return pending ? <span className="cs-spinner cs-nav-spinner" role="status" aria-label="Opening page" /> : null;
}

export function ContractorShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const add = useRef<HTMLDialogElement>(null);
  const segment = path.split("/")[2] || "";
  const currentProject = path.match(/^\/contractor\/projects\/[^/]+/)?.[0];
  const active = sections.find(([, , , slugs]) => (slugs as readonly string[]).includes(segment)) || sections[0];
  const localTabs = !currentProject ? tabs[active[0]] : undefined;
  const actions = [
    [currentProject ? currentProject + "/diary" : "/contractor/diaries", "Scan bill or add diary entry", Camera],
    [currentProject ? "/contractor/money?projectId="+currentProject.split("/").pop() : "/contractor/money","Expense or client receipt", Wallet],
    ["/contractor/projects?create=1", "New project", FolderOpen],
    [currentProject ? currentProject + "/estimates?create=1" : "/contractor/estimates?create=1", "New estimate", FileText],
    [currentProject ? currentProject + "/work-orders?create=1" : "/contractor/work-orders?create=1", "New work order", ClipboardList],
    [currentProject ? "/contractor/team?projectId=" + currentProject.split("/").pop() : "/contractor/team", "Invite team member", UserPlus],
  ] as const;
  function entry([slug, label, Icon]: Entry, short?: string) {
    return (
      <Link
        onClick={() => menu.current?.close()}
        aria-current={active[0] === slug ? "page" : undefined}
        key={slug}
        href={"/contractor" + (slug ? "/" + slug : "")}
      >
        <Icon size={18} aria-hidden="true" />
        {short || label}
        <NavigationStatus />
      </Link>
    );
  }

  const nav = (
    <>
      <div className="cs-brand"><Building2 /> Interior</div>
      <nav aria-label="Workspace" className="cs-primary-nav">
        {sections.slice(0, 5).map(item => entry(item))}
      </nav>
      <nav className="cs-account-nav" aria-label="Account">
        {entry(sections[5])}
      </nav>
      <button onClick={() => signOut({ callbackUrl: "/" })}>
        <LogOut size={17} /> Sign out
      </button>
    </>
  );
  return (
    <main className="cs">
      <aside className="cs-rail">{nav}</aside>
      <div className="cs-body">
        <header className="cs-head">
          <span>Interior / {active[1]}</span>
          <button onClick={() => add.current?.showModal()}>
            <Plus size={17} /> Create
          </button>
        </header>
        <div className="cs-content">
          {localTabs && <nav className="cs-tabs cs-section-tabs" aria-label={active[1] + " sections"}>
            {localTabs.map(([slug, label]) => <Link key={slug} href={"/contractor/" + slug} aria-current={segment === slug ? "page" : undefined}>{label}<NavigationStatus /></Link>)}
          </nav>}
          {["progress-updates", "invoices", "improvement-requests", "labor-assignments"].includes(segment) || /\/(manage|register)$/.test(path) ? <div className="cs-legacy">{children}</div> : children}
        </div>
      </div>
      <nav className="cs-bottom" aria-label="Quick access">
        {entry(sections[0])}
        {entry(sections[1])}
        <button onClick={() => add.current?.showModal()}>
          <Plus /> Create
        </button>
        {entry(sections[4], "Finance")}
        <button onClick={() => menu.current?.showModal()} aria-haspopup="dialog">
          <Menu size={19} /> More
        </button>
      </nav>
      <dialog className="cs-menu" ref={menu} aria-label="All sections">
        <button className="float-right" aria-label="Close menu" onClick={() => menu.current?.close()}>
          <X />
        </button>
        {nav}
      </dialog>
      <dialog className="cs-modal" ref={add} aria-label="Create">
        <button className="float-right" aria-label="Close" onClick={() => add.current?.close()}>
          <X />
        </button>
        <h2>Create</h2>
        {actions.map(([url, label, Icon]) => (
          <Link key={url} onClick={() => add.current?.close()} href={url}>
            <Icon size={18} /> {label}
          </Link>
        ))}
      </dialog>
    </main>
  );
}
