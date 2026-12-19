import { roomSchema } from "./inspection";
import { z } from "zod";
const text = z.string().trim().min(1).max(120);
export const units = ["sq ft", "r ft", "piece", "set", "job", "day", "unit"] as const;
const line = z
  .object({
    id: text,
    room: text,
    name: text,
    spec: z.string().trim().max(500),
    unit: z.enum(units),
    qty: z.number().positive().max(100000).multipleOf(0.01),
    rate: z.number().nonnegative().max(9999999999.99).multipleOf(0.01),
  })
  .strict();
export const scope = z
  .object({
    design:z.array(roomSchema.omit({notes:true})).min(1).max(20).optional(),
    rooms: z.array(text).min(1).max(80),
    lines: z.array(line).max(500),
    terms: z.string().max(4000),
    change: z.string().max(1000),
  })
  .strict()
  .refine(
    (s) =>
      new Set(s.rooms.map((r) => r.toLowerCase())).size === s.rooms.length &&
      new Set(s.lines.map((x) => x.id)).size === s.lines.length &&
      s.lines.every((x) => s.rooms.includes(x.room)),
    "Check room names and item IDs",
  );
export type Scope = z.infer<typeof scope>;
export type Line = Scope["lines"][number];
export type Quote = {
  id: string;
  projectId: string;
  title: string;
  status: string;
  updatedAt: string;
  version: number;
  previous: string | null;
  response: string;
  scope: Scope;
};
export type Project = { id: string; name: string };
export function cost(l: Line) {
  const value = Math.round(l.qty * 100) * Math.round(l.rate * 100);
  return Number.isSafeInteger(value)
    ? Math.floor((value + 50) / 100)
    : Infinity;
}
export const total = (s: Scope) => s.lines.reduce((n, l) => n + cost(l), 0);
export const money = (v: number) =>
  Number.isFinite(v)
    ? (v / 100).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      })
    : "Amount too large";
export function template(n: number): Scope {
  const rooms = [
    "Kitchen",
    "Living room",
    ...Array.from({ length: n }, (_, i) => "Bedroom " + (i + 1)),
  ];
  const lines: Line[] = [];
  function add(
    room: string,
    name: string,
    spec: string,
    qty: number,
    rate: number,
    unit: Line["unit"] = "sq ft",
  ) {
    lines.push({
      id: "item" + lines.length,
      room,
      name,
      spec,
      qty,
      rate,
      unit,
    });
  }
  if (n) {
    add("Kitchen", "Base cabinets", "Matte laminate", 60, 1800);
    add("Kitchen", "Wall cabinets", "Soft-close shutters", 36, 1650);
    add("Kitchen", "Countertop", "Granite", 18, 2100, "r ft");
    add("Living room", "TV unit", "Oak laminate", 1, 42000, "set");
    add("Living room", "False ceiling", "Gypsum board", 240, 120);
    rooms
      .slice(2)
      .forEach((room) => add(room, "Wardrobe", "Hinged shutters", 48, 1550));
  }
  return {
    rooms,
    lines,
    terms: "Prices exclude taxes. Measurements subject to site verification.",
    change: "",
  };
}
export function differences(a: Scope, b: Scope) {
  const detail = (x: Line) =>
    [
      x.room,
      x.name,
      x.spec,
      x.qty + " " + x.unit + " × " + money(Math.round(x.rate * 100)),
    ]
      .filter(Boolean)
      .join(" · ");
  const changes: string[] = [];
  for (const x of a.lines) {
    const y = b.lines.find((l) => l.id === x.id);
    if (!y) changes.push("Added · " + detail(x));
    else if (detail(y) !== detail(x))
      changes.push(detail(y) + " → " + detail(x));
  }
  for (const x of b.lines)
    if (!a.lines.some((y) => y.id === x.id))
      changes.push("Removed · " + detail(x));
  if (a.terms !== b.terms) changes.push("Terms changed");
  return changes;
}
