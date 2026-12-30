"use client";
import { useState, useRef } from "react";
import { useFormStatus } from "react-dom";
import {
  Check,
  Minus,
  Clock3,
  ArrowUpRight,
  Layers,
  ScanLine,
  Box,
  CheckCircle2,
} from "lucide-react";
import {
  plans,
  limits,
  planIds,
  isPlan,
  requestIssue,
  type Plan,
} from "../lib/plans";
import "./plans.css";

type Account = {
  plan: Plan;
  requested: string | null;
  status: string;
  until: string | null;
  active: number;
  business: string;
  bill: number;
  layout: number;
};
const price = (id: Plan) => "₹" + plans[id].price.toLocaleString("en-IN");
const common = [
  "Unlimited workers",
  "Estimates & quotations",
  "Attendance & daily updates",
  "Expenses & profit tracking",
  "Client portal",
];
const design = [
  "Automatic work planning",
  "Material catalogue",
  "2D & 3D design studio",
  "3D walkthrough",
];
const advanced = ["Voice & video inspection AI", "Cinematic video export"];
function Compare() {
  const rows: [string, (p: Plan) => boolean | number][] = [
    ["Active projects", (id) => limits[id]],
    ...common.map((label) => [label, () => true] as [string, () => boolean]),
    ...design.map(
      (label) =>
        [label, (id: Plan) => plans[id].design] as [
          string,
          (id: Plan) => boolean,
        ],
    ),
    ["AI bill scans / month", (id) => plans[id].bill],
    ["AI floor plans / month", (id) => plans[id].layout],
    ...advanced.map(
      (label) =>
        [label, (id: Plan) => plans[id].inspection] as [
          string,
          (id: Plan) => boolean,
        ],
    ),
  ];
  return (
    <div className="sp-table">
      <table aria-label="Features by plan">
        <thead>
          <tr>
            <th scope="col">Feature</th>
            {planIds.map((id) => (
              <th scope="col" key={id}>
                <span className="sp-long">{plans[id].name}</span>
                <span className="sp-short">
                  {id === "pro" ? "Pro" : plans[id].name}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, get]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {planIds.map((id) => {
                const val = get(id);
                return (
                  <td key={id}>
                    {!val ? (
                      <Minus
                        role="img"
                        aria-label="Not included"
                        className="sp-no"
                        size={17}
                      />
                    ) : val === true ? (
                      <Check role="img" aria-label="Included" size={18} />
                    ) : (
                      val
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PlanPicker() {
  const [choice, choose] = useState<Plan>("pro");
  return (
    <fieldset className="sp sp-sign">
      <legend>Choose a monthly plan</legend>
      {planIds.map((id) => (
        <label key={id} data-picked={id === choice}>
          <input
            type="radio"
            name="plan"
            checked={id === choice}
            value={id}
            onChange={() => choose(id)}
          />
          <span>
            <b>{plans[id].name}</b> · {limits[id]} projects
            <small>
              {id === "starter"
                ? "Site management and client portal"
                : id === "pro"
                  ? "Work planning, 3D and AI drafts"
                  : "Voice, video and cinematic export"}
            </small>
          </span>
          <b>{price(id)}</b>
        </label>
      ))}
      <details>
        <summary>Compare all features and AI limits</summary>
        <Compare />
      </details>
    </fieldset>
  );
}

function Confirm() {
  const { pending } = useFormStatus();
  return (
    <button className="sp-action" disabled={pending}>
      {pending ? "Sending…" : "Send for review"}
    </button>
  );
}
function Meter({
  label,
  n,
  max,
  icon,
}: {
  label: string;
  n: number;
  max: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="sp-meter">
      <span>
        {icon}
        {label}
      </span>
      <b>
        {n} <small>/ {max}</small>
      </b>
      <progress max={max} value={Math.min(max, n)} aria-label={label} />
    </div>
  );
}
export function SubscriptionPlans({
  account: a,
  action,
}: {
  account: Account;
  action: (f: FormData) => Promise<void>;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [target, pick] = useState<Plan>(a.plan);
  const pending = isPlan(a.requested) ? a.requested : null;
  const current = plans[a.plan],
    expired = a.status === "expired",
    trial = a.status === "trial";
  const date = a.until
    ? new Date(a.until).toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
      })
    : "";
  const selected = plans[target];
  return (
    <div className="sp">
      <header className="sp-title">
        <h1>Subscription</h1>
        <span>{a.business}</span>
      </header>
      <section className="sp-summary" aria-label="Plan and usage">
        <div className="sp-current">
          <span>
            {expired
              ? "Previous plan"
              : trial
                ? "Professional trial"
                : "Current plan"}
          </span>
          <h2>{current.name}</h2>
          <p>
            {date
              ? (expired
                  ? "Expired "
                  : trial
                    ? "Trial ends "
                    : "Access until ") + date
              : "Unlimited workers"}
          </p>
        </div>
        <div className="sp-usage">
          <Meter
            label="Active projects"
            n={a.active}
            max={limits[a.plan]}
            icon={<Layers />}
          />
          {!!current.bill && (
            <>
              <Meter
                label="AI bill scans"
                n={a.bill}
                max={current.bill}
                icon={<ScanLine />}
              />
              <Meter
                label="AI floor plans"
                n={a.layout}
                max={current.layout}
                icon={<Box />}
              />
            </>
          )}
          <small>
            {current.bill
              ? "AI allowances reset on the 1st of each month (IST)."
              : "Site management and client access included."}
          </small>
        </div>
      </section>
      {pending && (
        <aside className="sp-pending">
          <Clock3 size={19} />
          <div>
            <b>{plans[pending].name} request under review</b>
            <p>
              {expired
                ? "Access resumes after approval."
                : "Your " +
                  current.name +
                  (trial ? " trial" : " plan") +
                  " stays in place until approval" +
                  (date ? " or expiry" : "") +
                  "."}
            </p>
          </div>
        </aside>
      )}
      <div className="sp-heading">
        <h2>Monthly plans</h2>
        <a href="#features">Compare features ↓</a>
      </div>
      <div className="sp-cards">
        {planIds.map((id) => {
          const t = plans[id],
            same = id === a.plan && !expired;
          const issue = requestIssue(a, id, a.active);
          const label =
            pending === id
              ? "Under review"
              : same
                ? trial
                  ? "Continue after trial"
                  : a.until
                    ? "Request renewal"
                    : "Current plan"
                : expired || trial
                  ? "Request " + t.name
                  : t.price > current.price
                    ? "Upgrade to " + t.name
                    : "Switch to " + t.name;
          const highlights =
            id === "starter"
              ? [
                  "Estimates & site updates",
                  "Expenses & profit tracking",
                  "Client portal",
                ]
              : id === "pro"
                ? [
                    "Everything in Starter",
                    "Work planning & materials",
                    "2D, 3D & walkthroughs",
                  ]
                : [
                    "Everything in Professional",
                    "Voice & video inspection AI",
                    "Cinematic video export",
                  ];
          return (
            <article key={id} data-tier={id}>
              <div className="sp-name">
                <h3>{t.name}</h3>
                {id === "pro" && <span>Recommended</span>}
              </div>
              <div className="sp-price">
                {price(id)} <small>/ month</small>
              </div>
              <p>{t.description}</p>
              <ul>
                {[limits[id] + " active projects", ...highlights].map((x) => (
                  <li key={x}>
                    <Check size={15} />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="sp-quota">
                {t.bill
                  ? t.bill + " scans · " + t.layout + " AI plans / month"
                  : "No AI tools or Design Studio"}
              </div>
              <button
                className="sp-action"
                type="button"
                disabled={!!issue}
                onClick={() => {
                  pick(id);
                  modal.current?.showModal();
                }}
              >
                {issue && issue !== "Current plan" && issue !== "Under review"
                  ? issue
                  : label}
                {!issue ? (
                  <ArrowUpRight size={16} />
                ) : (
                  same && <CheckCircle2 size={16} />
                )}
              </button>
            </article>
          );
        })}
      </div>
      <p className="sp-note">
        All plans include unlimited workers. Plan changes require approval.
        Sending a request won’t charge you.
      </p>
      <div className="sp-heading" id="features">
        <h2>Compare features</h2>
        <span>
          <Minus size={16} /> Not included
        </span>
      </div>
      <Compare />
      <p className="sp-note">
        Each successful AI design draft, revision or custom furniture generation
        uses one floor plan credit. Failed requests and manual edits use none.
        Video export requires a supported browser.
      </p>
      <dialog className="sp-dialog" ref={modal} aria-labelledby="sp-confirm">
        <form action={action}>
          <input type="hidden" name="plan" value={target} />
          <input type="hidden" name="previous" value={pending || ""} />
          <input type="hidden" name="current" value={a.plan} />
          <h2 id="sp-confirm">Request {selected.name}?</h2>
          <p>
            {price(target)} per month · {limits[target]} active projects
          </p>
          {pending && (
            <p>This replaces your pending {plans[pending].name} request.</p>
          )}
          {selected.price < current.price && (
            <p>
              {selected.design
                ? "Voice and video AI and cinematic export will be unavailable."
                : "Automatic planning, Design Studio and AI tools will be unavailable."}{" "}
              Existing project records will be kept.
            </p>
          )}
          <p>
            The team will review your request before access changes. No payment
            is taken here.
          </p>
          <div>
            <button
              type="button"
              className="sp-action"
              onClick={() => modal.current?.close()}
            >
              Cancel
            </button>
            <Confirm />
          </div>
        </form>
      </dialog>
    </div>
  );
}
