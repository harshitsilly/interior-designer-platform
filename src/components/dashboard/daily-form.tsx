"use client";
import { useState } from "react";
import { useLanguage } from "./language-context";
import { WorkerHome } from "./worker-home";
import { daily, summary, type Report } from "@/lib/daily";
type Job = { id: string; name: string; sent: string };
export function DailyForm({ jobs, day }: { jobs: Job[]; day: string }) {
  const { language } = useLanguage(),
    hi = language === "hi";
  const [legacy, setLegacy] = useState(false);
  const [id, setId] = useState(jobs[0]?.id);
  const [saved, setSaved] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(0);
  const [form, setForm] = useState<Omit<Report, "order" | "day">>({
    area: "Site",
    status: "Continuing",
    doors: null,
    reason: "Materials needed",
  });
  const report = { ...form, order: id, day };
  const job = jobs.find((j) => j.id === id);
  const tr = (h: string, e: string) => (hi ? h : e);
  const areas = ["रसोई", "बेडरूम", "बैठक", "बाथरूम", "साइट"];
  const statuses = ["काम जारी है", "काम रुका है", "काम पूरा हुआ"];
  async function send() {
    setBusy(true);
    setError(0);
    try {
      const res = await fetch("/api/daily", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(report),
      });
      if (!res.ok) {
        setError(res.status);
        return;
      }
      setSaved((prev) => ({ ...prev, [id]: summary(report) }));
    } catch {
      setError(1);
    } finally {
      setBusy(false);
    }
  }
  const control = "block w-full rounded-xl border bg-white p-3 my-2 text-base";
  const previous = saved[id] || job?.sent;
  return (
    <div
      className="mx-auto max-w-lg space-y-4 p-4 text-slate-900"
      lang={language}
    >
      <button
        disabled={busy}
        className="min-h-12 underline"
        onClick={() => setLegacy(!legacy)}
      >
        {legacy
          ? tr("आज की रिपोर्ट", "Daily report")
          : tr(
              "हाज़िरी, फ़ोटो और आवाज़ के नोट",
              "Attendance, photos and voice notes",
            )}
      </button>
      {legacy ? (
        <WorkerHome />
      ) : (
        <>
          <h1 className="text-2xl font-semibold">
            {tr("आज की रिपोर्ट", "Daily report")}
          </h1>
          <p>{day}</p>
          {!job ? (
            <p>
              {tr(
                "आज कोई काम नहीं सौंपा गया है।",
                "No active assignment today.",
              )}
            </p>
          ) : (
            <fieldset className="space-y-4" disabled={busy}>
              <label className="block">
                {tr("अपना काम चुनें", "Your task")}
                <select
                  className={control}
                  value={id}
                  onChange={(e) => {
                    setId(e.target.value);
                    setError(0);
                    setForm({
                      area: "Site",
                      status: "Continuing",
                      doors: null,
                      reason: "Materials needed",
                    });
                  }}
                >
                  {jobs.map((j) => (
                    <option key={j.id} value={j.id}>
                      {j.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                {tr("कहाँ काम किया?", "Work area")}
                <select
                  className={control}
                  value={form.area}
                  onChange={(e) =>
                    setForm({ ...form, area: e.target.value as Report["area"] })
                  }
                >
                  {daily.shape.area.options.map((v, i) => (
                    <option key={v} value={v}>
                      {tr(areas[i], v)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                {tr(
                  "अलमारी के कितने दरवाज़े लगाए? (वैकल्पिक)",
                  "Cabinet doors fitted (optional)",
                )}
                <input
                  className={control}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={999}
                  value={form.doors ?? ""}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      doors:
                        e.target.value === "" ? null : Number(e.target.value),
                    })
                  }
                />
              </label>
              {daily.shape.status.options.map((v, i) => (
                <button
                  key={v}
                  aria-pressed={form.status === v}
                  className={
                    control +
                    " aria-pressed:bg-emerald-800 aria-pressed:text-white"
                  }
                  onClick={() => setForm({ ...form, status: v })}
                >
                  {tr(statuses[i], v)}
                </button>
              ))}
              {form.status === "Paused" && (
                <label className="block">
                  {tr(
                    "रुकने की वजह · ग्राहक को नहीं दिखेगी",
                    "Reason · hidden from client",
                  )}
                  <select
                    className={control}
                    value={form.reason}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        reason: e.target.value as Report["reason"],
                      })
                    }
                  >
                    {daily.shape.reason.options.map((v, i) => (
                      <option key={v} value={v}>
                        {tr(
                          [
                            "सामान चाहिए",
                            "औज़ार चाहिए",
                            "फ़ैसला बाकी है",
                            "अन्य",
                          ][i],
                          v,
                        )}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <div className="rounded-xl bg-emerald-50 p-4">
                {tr("ग्राहक को यह दिखेगा", "Client preview")}
                <p lang="en">{summary(report)}</p>
              </div>
              {previous && (
                <p role="status">
                  {tr("आज की भेजी गई रिपोर्ट", "Sent today")} · {previous}
                </p>
              )}
              {error > 0 && (
                <p role="alert">
                  {error === 409 || error === 403
                    ? tr(
                        "दिन या काम बदल गया है। पेज फिर खोलें।",
                        "Reload to check the day and assignment.",
                      )
                    : tr(
                        "रिपोर्ट नहीं भेजी गई। फिर कोशिश करें।",
                        "Could not send. Try again.",
                      )}
                </p>
              )}
              <button
                disabled={!daily.safeParse(report).success}
                className="w-full rounded-xl bg-emerald-900 p-4 text-white disabled:opacity-50"
                onClick={send}
              >
                {busy
                  ? tr("भेज रहे हैं…", "Sending…")
                  : previous
                    ? tr("आज की रिपोर्ट बदलें", "Replace today’s report")
                    : tr("रिपोर्ट भेजें", "Send report")}
              </button>
            </fieldset>
          )}
        </>
      )}
    </div>
  );
}
