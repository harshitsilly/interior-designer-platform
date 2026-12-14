import { z } from "zod";
export const entry = z
  .object({
    kind: z.enum(["Bill", "Site photo", "Note"]),
    day: z.iso.date(),
    amount: z.string().regex(/^(?:\d{1,10}(?:\.\d{1,2})?)?$/),
    text: z.string().trim().max(6000),
    photo: z.boolean(),
  })
  .strict()
  .refine((v) => v.photo || v.text.length > 0);
export type Entry = z.infer<typeof entry> & { id: string };
export function readBill(text: string) {
  const date = text.match(/\b(\d{1,2})[.\/-](\d{1,2})[.\/-](20\d\d)\b/);
  const day =
    date &&
    [date[3], date[2].padStart(2, "0"), date[1].padStart(2, "0")].join("-");
  const amounts = Array.from(
    text.matchAll(
      /^[ \t]*(?:grand\s+total|net\s+(?:payable|amount)|total(?:\s+amount)?|amount\s+due|कुल)[ \t:₹=-]*(?:(?:rs\.?|inr)[ \t]*)?([\d,]+(?:\.\d{1,2})?)(?![\d.])/gim,
    ),
  );
  const amount = amounts.at(-1)?.[1].replaceAll(",", "") || "";
  return {
    day: day && z.iso.date().safeParse(day).success ? day : "",
    amount: /^\d{1,10}(?:\.\d{1,2})?$/.test(amount) ? amount : "",
  };
}
