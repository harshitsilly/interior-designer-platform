import { successor } from "@/lib/quote-server";
export function approvedWork(
  quotes: { id: string; status: string; amount: unknown }[],
) {
  const paise = (v: string) => Math.round(Number(v) * 100);
  const byId = new Map(quotes.map((r) => [r.id, r]));
  const approved = quotes.filter((r) => {
    if (r.status !== "APPROVED") return false;
    let next = byId.get(successor(r.id));
    while (next) {
      if (next.status === "APPROVED") return false;
      next = byId.get(successor(next.id));
    }
    return true;
  });
  const value = approved.reduce((s, r) => s + paise(String(r.amount)), 0);
  return { value, approved };
}
