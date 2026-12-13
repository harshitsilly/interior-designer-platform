import { z } from "zod";
export const daily = z
  .object({
    order: z.string().min(1),
    day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    area: z.enum(["Kitchen", "Bedroom", "Living room", "Bathroom", "Site"]),
    status: z.enum(["Continuing", "Paused", "Reported complete"]),
    doors: z.number().int().min(0).max(999).nullable(),
    reason: z.enum([
      "Materials needed",
      "Tools needed",
      "Decision needed",
      "Other",
    ]),
  })
  .strict();
export type Report = z.infer<typeof daily>;
export function summary(r: Report) {
  return [
    r.area,
    r.doors === null
      ? null
      : r.doors + " cabinet door" + (r.doors === 1 ? "" : "s") + " fitted",
    r.status,
  ]
    .filter(Boolean)
    .join(" · ");
}
export const indiaDay = (now: Date) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(now);
export const dailyPrefix = "daily-";
