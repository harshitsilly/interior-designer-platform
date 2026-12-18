"use client";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useRef, type ReactNode } from "react";
import {
  House, FolderOpen, ClipboardList, FileText, Users, Wallet, CalendarCheck,
  ImageIcon, MessageSquare, UserPlus, Plus, Menu, LogOut, Building2, X,
  DraftingCompass, CreditCard, HardHat, Camera,
} from "lucide-react";
import "./contractor.css";

const groups = [
  ["Workspace", [
    ["", "Home", House],
    ["projects", "Projects", FolderOpen],
    ["studio", "Design studio", DraftingCompass],
  ]],
  ["Site management", [
    ["work-orders", "Work orders", ClipboardList],
    ["progress-updates", "Site updates", ImageIcon],
  ]],
  ["Team", [
    ["team", "Members & invites", Users],
    ["labor-assignments", "Assignments", HardHat],
    ["attendance", "Attendance", CalendarCheck],
  ]],
  ["Finance", [
    ["estimates", "Estimates", FileText],
    ["money", "Expenses & profit", Wallet],
    ["invoices", "Invoices", Wallet],
  ]],
  ["Approvals", [["improvement-requests", "Change requests", MessageSquare]]],
  ["Settings", [["subscription", "Subscription", CreditCard]]],
] as const;

const links = groups.flatMap(([, entries]) => [...entries]);
type Entry = (typeof links)[number];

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
  const actions = [
    [currentProject ? currentProject + "/diary" : "/contractor/studio?tool=diary", "Scan bill or add diary entry", Camera],
    [currentProject ? "/contractor/money?projectId="+currentProject.split("/").pop() : "/contractor/money","Expense or client receipt", Wallet],
    ["/contractor/projects?create=1", "New project", FolderOpen],
    ["/contractor/estimates?create=1", "New estimate", FileText],
    ["/contractor/work-orders?create=1", "New work order", ClipboardList],
    ["/contractor/team", "Invite team member", UserPlus],
  ] as const;
  function entry([slug, label, Icon]: Entry, short?: string) {
    return (
      <Link
        onClick={() => menu.current?.close()}
        aria-current={segment === slug ? "page" : undefined}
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
      {groups.map(([group, entries]) => (
        <nav key={group} aria-label={group}>
          <small>{group}</small>
          {entries.map(item => entry(item))}
        </nav>
      ))}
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
          <span>Interior / {links.find(([slug]) => slug === segment)?.[1] || "Home"}</span>
          <button onClick={() => add.current?.showModal()}>
            <Plus size={17} /> Create
          </button>
        </header>
        <div className="cs-content">{children}</div>
      </div>
      <nav className="cs-bottom" aria-label="Quick access">
        {entry(groups[0][1][0])}
        {entry(groups[0][1][1])}
        <button onClick={() => add.current?.showModal()}>
          <Plus /> Create
        </button>
        {entry(groups[2][1][0], "Team")}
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
