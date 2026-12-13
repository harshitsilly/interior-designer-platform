"use client";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./language-context";
import { daily } from "@/lib/daily";
import {
  photoLimit,
  photoTypes,
  voiceLimit,
  voiceTypes,
  reportSummary,
  statusHindi,
  unitLabel,
  type workUnit,
  type WorkerReport,
} from "@/lib/worker-report";
import {
  blankDraft,
  loadDrafts,
  saveDrafts,
  type Draft,
} from "./worker-drafts";
import { WorkerVoice } from "./worker-voice";
type Job = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  voiceMemoUrl: string | null;
  unit: ReturnType<typeof workUnit>;
  sent: string;
};
type Shift = { checkInAt: string | null; checkOutAt: string | null };
type Props = {
  jobs: Job[];
  projects: { id: string; name: string }[];
  shifts: Record<string, Shift>;
  day: string;
  workerId: string;
};
const button = "min-h-12 rounded-xl px-4 font-semibold disabled:opacity-50";
const primary = button + " w-full bg-emerald-900 text-white";
const field =
  "mt-1 block min-h-12 w-full rounded-xl border border-emerald-900/25 bg-white px-3 py-2 text-base";
const clock = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
async function post<T>(url: string, body: FormData | object): Promise<T> {
  const form = body instanceof FormData;
  const response = await fetch(url, {
    method: "POST",
    headers: form ? undefined : { "Content-Type": "application/json" },
    body: form ? body : JSON.stringify(body),
  });
  if (!response.ok) throw new Error(String(response.status));
  return (await response.json()).data;
}
export function DailyForm({ jobs, projects, shifts, day, workerId }: Props) {
  const hi = useLanguage().language === "hi";
  const t = (h: string, e: string) => (hi ? h : e);
  const key = workerId + ":" + day;
  const [site, setSite] = useState(projects[0]?.id ?? "");
  const [order, setOrder] = useState("");
  const [attendance, setAttendance] = useState(shifts);
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [sent, setSent] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [recording, setRecording] = useState(false);
  const [notice, setNotice] = useState("");
  const [problem, setProblem] = useState("");
  const [storageError, setStorageError] = useState(false);
  const writes = useRef(Promise.resolve());
  const draftRef = useRef<Record<string, Draft>>({});
  useEffect(() => {
    let active = true;
    loadDrafts(key)
      .then((saved) => {
        if (active) {
          draftRef.current = saved;
          setDrafts(saved);
        }
      })
      .catch(() => {
        if (active) setStorageError(true);
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, [key]);
  const save = (next: Record<string, Draft>) => {
    draftRef.current = next;
    setDrafts(next);
    writes.current = writes.current
      .then(() => saveDrafts(key, next))
      .catch(() => setStorageError(true));
  };
  const siteJobs = jobs.filter((job) => job.projectId === site);
  const job = siteJobs.find((job) => job.id === order) ?? siteJobs[0];
  const shift = attendance[site],
    checkedIn = !!shift?.checkInAt,
    ended = !!shift?.checkOutAt;
  const draft = (job && drafts[job.id]) ?? blankDraft;
  const edit = (change: Partial<Draft>) => {
    if (!job) return;
    setNotice("");
    setProblem("");
    save({
      ...draftRef.current,
      [job.id]: { ...(draftRef.current[job.id] ?? blankDraft), ...change },
    });
  };
  const report: WorkerReport = {
    order: job?.id ?? "",
    day,
    status: draft.status,
    quantity: draft.quantity === "" ? null : Number(draft.quantity),
    reason: draft.reason,
  };
  const fileChange = (kind: "photo" | "voice", file?: File) => {
    if (!file) return;
    const types: readonly string[] = kind === "photo" ? photoTypes : voiceTypes;
    const limit = kind === "photo" ? photoLimit : voiceLimit;
    if (!types.includes(file.type) || file.size > limit || !file.size) {
      setProblem("attachment");
      return;
    }
    edit({ [kind]: file });
  };
  async function mark(action: "in" | "out") {
    if (busy || recording || !site) return;
    setProblem("");
    setNotice("");
    if (
      action === "out" &&
      siteJobs.some((item) => {
        const current = draftRef.current[item.id];
        return (
          current &&
          (current.quantity !== "" ||
            current.status !== "Continuing" ||
            current.reason.trim() ||
            current.photo ||
            current.voice)
        );
      })
    ) {
      setProblem("unsent");
      return;
    }
    setBusy(true);
    try {
      const value = await post<Shift>("/api/worker-shift", {
        projectId: site,
        day,
        action,
      });
      setAttendance((current) => ({ ...current, [site]: value }));
      setNotice(action);
    } catch (error) {
      setProblem(
        error instanceof Error && error.message === "409" ? "shift" : "retry",
      );
    } finally {
      setBusy(false);
    }
  }
  async function send() {
    if (!job || busy || recording) return;
    if (draft.status === "Paused" && !draft.reason.trim()) {
      setProblem("reason");
      return;
    }
    setBusy(true);
    setProblem("");
    setNotice("");
    try {
      const body = new FormData();
      body.set("report", JSON.stringify(report));
      if (draft.photo) body.set("photo", draft.photo);
      if (draft.voice) body.set("voice", draft.voice);
      const value = await post<{ message: string }>("/api/worker-report", body);
      const next = { ...draftRef.current };
      delete next[job.id];
      save(next);
      setSent((current) => ({ ...current, [job.id]: value.message }));
      setNotice("sent");
    } catch (error) {
      setProblem(
        error instanceof Error && error.message === "409" ? "shift" : "retry",
      );
    } finally {
      setBusy(false);
    }
  }
  const messages: Record<string, string> = {
    attachment: t(
      "छोटी फोटो (2.5 MB) या ऑडियो (1 MB) चुनें।",
      "Choose a supported photo up to 2.5 MB or audio file up to 1 MB.",
    ),
    unsent: t(
      "चेक आउट से पहले इस साइट के ड्राफ्ट भेजें।",
      "Send this site’s drafts before checking out.",
    ),
    reason: t("काम रुकने की वजह लिखें।", "Enter a reason for the blocker."),
    retry: t(
      "भेज नहीं पाए। कनेक्शन देखें और दोबारा कोशिश करें।",
      "Couldn’t send. Check your connection and retry.",
    ),
    shift: t(
      "पेज फिर खोलें और साइट, तारीख और हाज़िरी देखें।",
      "Refresh and check the site, date and attendance.",
    ),
  };
  return (
    <div
      className="mx-auto max-w-lg space-y-4 px-4 py-5 text-emerald-950"
      lang={hi ? "hi" : "en"}
    >
      <section className="rounded-2xl bg-emerald-950 p-5 text-white">
        <p className="text-sm text-emerald-100">{day}</p>
        <h1 className="mt-1 text-2xl font-semibold">
          {t("आज की रिपोर्ट", "Daily report")}
        </h1>
        {projects.length > 1 && (
          <label className="mt-3 block">
            {t("साइट चुनें", "Select a site")}
            <select
              className={field + " text-emerald-950"}
              value={site}
              disabled={busy || recording}
              onChange={(event) => {
                setSite(event.target.value);
                setNotice("");
                setProblem("");
              }}
            >
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {projects.length === 1 && <p>{projects[0].name}</p>}
        {shift?.checkInAt && (
          <p className="mt-3 text-emerald-100">
            {t("आए", "In")} {clock(shift.checkInAt)}
            {shift.checkOutAt &&
              " · " + t("गए", "Out") + " " + clock(shift.checkOutAt)}
          </p>
        )}
        {!checkedIn && job && (
          <button
            className={button + " mt-4 w-full bg-amber-100 text-emerald-950"}
            disabled={busy}
            onClick={() => void mark("in")}
          >
            {t("हाज़िरी लगाएं", "Check in")}
          </button>
        )}
      </section>
      {problem && (
        <p role="alert" className="rounded-xl bg-amber-100 p-3">
          {messages[problem]}
        </p>
      )}
      {notice && (
        <p role="status" className="rounded-xl bg-emerald-100 p-3">
          {notice === "sent"
            ? t("अपडेट भेज दिया गया", "Update sent")
            : notice === "in"
              ? t("हाज़िरी लग गई", "Checked in")
              : t("दिन का काम दर्ज है", "Checked out")}
        </p>
      )}
      {storageError && (
        <p role="status" className="rounded-xl bg-amber-50 p-3">
          {t(
            "इस फ़ोन पर ड्राफ्ट सेव नहीं हो पा रहा। अपडेट भेजने तक पेज खुला रखें।",
            "This device couldn’t save drafts. Keep this page open until you send the update.",
          )}
        </p>
      )}
      {!job && (
        <p className="rounded-xl bg-white p-4">
          {t(
            "इस साइट पर आज कोई काम नहीं मिला।",
            "No active assignment at this site.",
          )}
        </p>
      )}
      {job && (
        <section className="space-y-4 rounded-2xl border border-emerald-900/10 bg-white p-4">
          <label className="block font-semibold">
            {t("आज का काम", "Today’s work")}
            <select
              className={field}
              value={job.id}
              disabled={busy || recording}
              onChange={(event) => {
                setOrder(event.target.value);
                setNotice("");
                setProblem("");
              }}
            >
              {siteJobs.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                  {sent[item.id] || item.sent ? " ✓" : ""}
                </option>
              ))}
            </select>
          </label>
          <p className="whitespace-pre-wrap text-sm">{job.description}</p>
          {job.voiceMemoUrl && (
            <audio
              aria-label={t("काम के निर्देश", "Work instructions")}
              controls
              preload="none"
              src={job.voiceMemoUrl}
              className="w-full"
            />
          )}
          {(sent[job.id] || job.sent) && (
            <p className="rounded-xl bg-emerald-50 p-3 text-sm">
              {t("भेजा गया अपडेट", "Sent update")}&nbsp;·{" "}
              {sent[job.id] || job.sent}
            </p>
          )}
          {checkedIn && !ended && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void send();
              }}
            >
              <fieldset disabled={!ready || busy} className="space-y-4">
                {job.unit && (
                  <label className="block">
                    {t("आज कितना काम हुआ", "Work done today")} ·{" "}
                    {unitLabel(job.unit, hi)}
                    <input
                      className={field}
                      type="number"
                      min="0"
                      max="100000"
                      step={
                        job.unit === "doors" || job.unit === "count" ? 1 : 0.01
                      }
                      inputMode="decimal"
                      value={draft.quantity}
                      onChange={(event) =>
                        edit({ quantity: event.target.value })
                      }
                    />
                  </label>
                )}
                <div
                  role="group"
                  aria-label={t("काम की स्थिति", "Work status")}
                  className="grid gap-2"
                >
                  {daily.shape.status.options.map((status) => (
                    <button
                      className={
                        button +
                        (status === draft.status
                          ? " bg-emerald-900 text-white"
                          : " bg-emerald-50")
                      }
                      key={status}
                      type="button"
                      aria-pressed={status === draft.status}
                      onClick={() => edit({ status })}
                    >
                      {t(statusHindi[status], status)}
                    </button>
                  ))}
                </div>
                {draft.status === "Paused" && (
                  <label className="block">
                    {t(
                      "रुकने की वजह · सिर्फ ठेकेदार के लिए",
                      "Blocker · contractor only",
                    )}
                    <textarea
                      className={field}
                      required
                      maxLength={250}
                      value={draft.reason}
                      onChange={(event) => edit({ reason: event.target.value })}
                    />
                  </label>
                )}
                <label className="block">
                  {t("फोटो · सिर्फ ठेकेदार के लिए", "Photo · contractor only")}
                  <input
                    className={field}
                    type="file"
                    accept={photoTypes.join(",")}
                    capture="environment"
                    onChange={(event) => {
                      fileChange("photo", event.target.files?.[0]);
                      event.target.value = "";
                    }}
                  />
                </label>
                {draft.photo && (
                  <button
                    className={button + " bg-emerald-50"}
                    type="button"
                    onClick={() => edit({ photo: null })}
                  >
                    {t("फोटो हटाएं", "Remove photo")} · {draft.photo.name}
                  </button>
                )}
                <WorkerVoice
                  key={job.id}
                  hi={hi}
                  onRecord={(file) => fileChange("voice", file)}
                  onBusy={setRecording}
                />
                <label className="block">
                  {t("या ऑडियो फ़ाइल चुनें", "Or choose an audio file")}
                  <input
                    className={field}
                    type="file"
                    accept={voiceTypes.join(",")}
                    disabled={recording}
                    onChange={(event) => {
                      fileChange("voice", event.target.files?.[0]);
                      event.target.value = "";
                    }}
                  />
                </label>
                {draft.voice && (
                  <button
                    className={button + " bg-emerald-50"}
                    type="button"
                    disabled={recording}
                    onClick={() => edit({ voice: null })}
                  >
                    {t("वॉइस नोट हटाएं", "Remove voice note")}
                  </button>
                )}
                <p className="rounded-xl bg-emerald-50 p-3 text-sm">
                  {t("ग्राहक को दिखेगा", "Client preview")} ·{" "}
                  {reportSummary(job.title, job.unit, report, hi)}
                </p>
                <div className="grid gap-2">
                  <button className={primary} disabled={recording}>
                    {busy
                      ? t("भेज रहे हैं…", "Sending…")
                      : t("अपडेट भेजें", "Send update")}
                  </button>
                  {drafts[job.id] && (
                    <button
                      type="button"
                      className={button + " bg-emerald-50"}
                      disabled={recording}
                      onClick={() => {
                        const next = { ...draftRef.current };
                        delete next[job.id];
                        save(next);
                        setProblem("");
                      }}
                    >
                      {t("ड्राफ्ट हटाएं", "Discard draft")}
                    </button>
                  )}
                </div>
              </fieldset>
            </form>
          )}
        </section>
      )}
      {checkedIn && !ended && (
        <button
          className={button + " w-full bg-amber-100"}
          disabled={!ready || busy || recording}
          onClick={() => void mark("out")}
        >
          {t("दिन का काम खत्म करें", "Check out")}
        </button>
      )}
    </div>
  );
}
