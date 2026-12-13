"use client";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useRef, type ReactNode } from "react";
import {
  House,
  FolderOpen,
  ClipboardList,
  FileText,
  Users,
  Wallet,
  CalendarCheck,
  ImageIcon,
  MessageSquare,
  UserPlus,
  Plus,
  Menu,
  LogOut,
  Building2,
  X,
} from "lucide-react";
import "./contractor.css";
const links = [
  ["", "Overview", House],
  ["projects", "Projects", FolderOpen],
  ["work-orders", "Work orders", ClipboardList],
  ["labor-assignments", "Labour assignments", Users],
  ["attendance", "Attendance", CalendarCheck],
  ["progress-updates", "Site updates", ImageIcon],
  ["estimates", "Estimates", FileText],
  ["invoices", "Invoices", Wallet],
  ["improvement-requests", "Change requests", MessageSquare],
  ["users", "People", UserPlus],
] as const;
function NavigationStatus() {
  const { pending } = useLinkStatus();
  return pending ? <span className="cs-spinner cs-nav-spinner" role="status" aria-label="Opening page" /> : null;
}
export function ContractorShell({ children }: { children: ReactNode }) {
  const path = usePathname(),
    menu = useRef<HTMLDialogElement>(null),
    add = useRef<HTMLDialogElement>(null);
  function entry(i: number, short?: string) {
    const [slug, label, Icon] = links[i],
      url = "/contractor" + (slug ? "/" + slug : "");
    return (
      <Link
        onClick={() => menu.current?.close()}
        aria-current={
          path === url || (slug && path.startsWith(url + "/"))
            ? "page"
            : undefined
        }
        key={i}
        href={url}
      >
        <Icon size={18} />
        {short || label}
        <NavigationStatus />
      </Link>
    );
  }
  const nav = (
    <>
      <div className="cs-brand">
        <Building2 /> Interior
      </div>
      {links.map((_, i) => (
        <div key={i}>
          {[0, 2, 6, 8].includes(i) && (
            <small>
              {i === 0
                ? "Workspace"
                : i === 2
                  ? "Site activity"
                  : i === 6
                    ? "Commercial"
                    : "Management"}
            </small>
          )}
          {entry(i)}
        </div>
      ))}
      <button onClick={() => signOut({ callbackUrl: "/" })}>
        <LogOut size={17} />
        Sign out
      </button>
      <Link href="/demo?role=contractor">Try staging demo</Link>
    </>
  );
  return (
    <main className="cs">
      <aside className="cs-rail">{nav}</aside>
      <div className="cs-body">
        <header className="cs-head">
          <span>
            Interior /{" "}
            {links.find(([s]) => s === path.split("/")[2])?.[1] || "Overview"}
          </span>
          <button onClick={() => add.current?.showModal()}>
            <Plus size={17} /> Create
          </button>
        </header>
        <div className="cs-content">{children}</div>
      </div>
      <nav className="cs-bottom" aria-label="Workspace">
        {entry(0, "Home")}
        {entry(1)}
        <button onClick={() => add.current?.showModal()}>
          <Plus />
          Create
        </button>
        {entry(4, "Team")}
        <button onClick={() => menu.current?.showModal()}>
          <Menu size={19} />
          More
        </button>
      </nav>
      <dialog className="cs-menu" ref={menu}>
        <button aria-label="Close menu" onClick={() => menu.current?.close()}>
          <X />
        </button>
        {nav}
      </dialog>
      <dialog className="cs-modal" ref={add}>
        <button
          className="float-right"
          aria-label="Close"
          onClick={() => add.current?.close()}
        >
          <X />
        </button>
        <h2>Create</h2>
        {[1, 6, 2, 9].map((i, j) => (
          <Link
            key={i}
            onClick={() => add.current?.close()}
            href={"/contractor/" + links[i][0] + "?create=1"}
          >
            <Plus size={18} />
            {
              [
                "New project",
                "New estimate",
                "New work order",
                "Manage people",
              ][j]
            }
          </Link>
        ))}
      </dialog>
    </main>
  );
}
