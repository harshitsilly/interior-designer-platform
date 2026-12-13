import { z } from "zod";
import { daily } from "./daily";

const trades = {
  doors: ["doors", "दरवाज़े"],
  area: ["sq ft", "वर्ग फुट"],
  length: ["r ft", "फुट"],
  count: ["pieces", "नग"],
} as const;

export function workUnit(title: string): keyof typeof trades | null {
  if (/install.*door|cabinet.*door|दरवाज़/i.test(title)) return "doors";
  if (/marble|floor|tiling|paint|ceiling|मार्बल|टाइल|पेंट/i.test(title))
    return "area";
  if (/skirting|trim|beading/i.test(title)) return "length";
  if (/fixture|socket|switch|lights/i.test(title)) return "count";
  return null;
}
export const workerReport = z
  .object({
    order: daily.shape.order,
    day: daily.shape.day,
    status: daily.shape.status,
    quantity: z.number().min(0).max(100000).multipleOf(0.01).nullable(),
    reason: z.string().trim().max(250),
  })
  .strict()
  .refine((report) => report.status !== "Paused" || report.reason.length > 0);
export type WorkerReport = z.infer<typeof workerReport>;

export const statusHindi = {
  Continuing: "काम चल रहा है",
  Paused: "काम रुका है",
  "Reported complete": "काम पूरा हुआ",
};

export function unitLabel(unit: ReturnType<typeof workUnit>, hi = false) {
  return unit ? trades[unit][hi ? 1 : 0] : "";
}
export function reportSummary(
  title: string,
  unit: ReturnType<typeof workUnit>,
  report: WorkerReport,
  hi = false,
) {
  const quantity =
    report.quantity === null ? "" : report.quantity + " " + unitLabel(unit, hi);
  return [title, quantity, hi ? statusHindi[report.status] : report.status]
    .filter(Boolean)
    .join(" · ");
}
export const photoTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
] as const;
export const voiceTypes = [
  "audio/webm",
  "audio/mp4",
  "audio/ogg",
  "audio/mpeg",
  "audio/wav",
  "video/mp4",
  "video/webm",
] as const;
export const photoLimit = 2500000;
export const voiceLimit = 1000000;
