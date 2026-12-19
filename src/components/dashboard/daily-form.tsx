"use client";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./language-context";
import { Camera, CheckCircle2, CirclePause, Hammer, Volume2, MapPin } from "lucide-react";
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
const button = "min-h-14 rounded-xl px-4 font-semibold disabled:opacity-50";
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
  const workDay=(j:Job)=>j.description.match(/^\[Planned (\d{4}-\d{2}-\d{2})\]/)?.[1]||"";
  const [site, setSite] = useState(projects.find(p=>shifts[p.id]?.checkInAt&&!shifts[p.id]?.checkOutAt)?.id??jobs.find(j=>workDay(j)===day)?.projectId??jobs.find(j=>workDay(j)<=day)?.projectId??projects[0]?.id??"");
  const [revise,setRevise]=useState("");
  const [canRead,setCanRead]=useState(false);
  useEffect(()=>{setCanRead("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);return ()=>window.speechSynthesis?.cancel()},[site]);
  const [listening,setListening]=useState(false);

  const [order, setOrder] = useState("");
  const [attendance, setAttendance] = useState(shifts);
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [sent, setSent] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [recording, setRecording] = useState(false);
  useEffect(()=>{setListening(false);window.speechSynthesis?.cancel()},[order,site,hi,recording]);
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
  const upcoming=jobs.filter(j=>j.projectId===site&&workDay(j)>day).sort((a,b)=>workDay(a).localeCompare(workDay(b)));
  const siteJobs=jobs.filter(j=>j.projectId===site&&workDay(j)<=day).sort((a,b)=>Number(workDay(b)===day)-Number(workDay(a)===day));
  const job = siteJobs.find((job) => job.id === order) ?? siteJobs[0];
  const instructions=job?.description.replace(/^\[Planned [\d-]+\]\s*/,"")||"";
  const readJob=()=>{
    speechSynthesis.cancel();
    if(listening){setListening(false);return}
    const text=[projects.find(p=>p.id===site)?.name,job?.title,instructions, t("काम के बाद नीचे अपनी रिपोर्ट भेजें।","Send your update after work.")].filter(Boolean).join(". ");
    const msg=new SpeechSynthesisUtterance(text);
    msg.lang=hi?"hi-IN":"en-IN";msg.rate=.88;
    msg.onend=()=>setListening(false);msg.onerror=e=>{setListening(false);if(e.error!=="canceled"&&e.error!=="interrupted")setCanRead(false)};
    setListening(true);speechSynthesis.speak(msg);
  };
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
      setRevise("");setNotice("sent");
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
      className="mx-auto max-w-lg space-y-3 px-3 py-3 text-emerald-950 text-base break-words"
      lang={hi ? "hi" : "en"}
    >
      <section className="rounded-2xl bg-emerald-950 p-5 text-white">
        <p className="flex items-center gap-2 text-emerald-100"><MapPin size={18}/>{new Date(day+"T00:00:00Z").toLocaleDateString(hi?"hi-IN":"en-IN",{weekday:"long",day:"numeric",month:"short",timeZone:"Asia/Kolkata"})}</p>
        <h1 className="mt-1 text-2xl font-semibold">
          {projects.length===1?projects[0].name:t("आज की साइट","Today’s site")}
        </h1>
        {projects.length > 1 && (
          <label className="mt-3 block">
            {t("साइट चुनें", "Select a site")}
            <select
              className={field + " text-emerald-950"}
              value={site}
              disabled={busy || recording}
              onChange={(event) => {
                setOrder("");setRevise("");setSite(event.target.value);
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
        {job && <p className="mt-2 text-lg">{job.title}</p>}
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
            {t("मैं साइट पर हूँ · हाज़िरी लगाएँ", "I’m on site · Check in")}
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
      {upcoming.length>0 && <details className="rounded-xl bg-white p-4"><summary className="font-semibold">{t("आगे का काम","Upcoming work")} · {upcoming.length}</summary>{upcoming.map(j=><p key={j.id} className="mt-3">{workDay(j)} · {j.title}</p>)}</details>}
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
          {siteJobs.length>1 && <label className="block font-semibold">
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
          </label>}
          <p className="whitespace-pre-wrap text-lg">{instructions}</p>
          {canRead&&!job.voiceMemoUrl&&<button type="button" className={button+" flex w-full items-center justify-center gap-2 bg-emerald-50"} disabled={recording} onClick={readJob}><Volume2/>{listening?t("रोकें","Stop"):t("काम सुनें","Listen to task")}</button>}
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
          {checkedIn&&!ended&&(sent[job.id]||job.sent)&&revise!==job.id&&<button type="button" className={button+" bg-emerald-50"} onClick={()=>setRevise(job.id)}>{t("रिपोर्ट बदलें","Change update")}</button>}
          {checkedIn && !ended && (!(sent[job.id]||job.sent)||revise===job.id) && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void send();
              }}
            >
              <fieldset disabled={!ready || busy} className="space-y-4">
                <h2 className="text-xl font-semibold">{t("काम कैसा चल रहा है?","How is the work going?")}</h2>
                {job.unit && (
                  <label className="block">
                    {t("कितना काम हुआ (चाहें तो भरें)", "Quantity (optional)")} ·{" "}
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
                        button + " flex items-center gap-3 text-lg " +
                        (status === draft.status
                          ? " bg-emerald-900 text-white"
                          : " bg-emerald-50")
                      }
                      key={status}
                      type="button"
                      aria-pressed={status === draft.status}
                      onClick={() => edit({ status })}
                    >
                      {status==="Paused"?<CirclePause/>:status==="Continuing"?<Hammer/>:<CheckCircle2/>}{t(statusHindi[status], status==="Reported complete"?"Work finished":status==="Paused"?"Work stopped":"Work in progress")}
                    </button>
                  ))}
                </div>
                {draft.status === "Paused" && (
                  <label className="block">
                    {t(
                      "रुकने की वजह · सिर्फ ठेकेदार के लिए",
                      "Blocker · contractor only",
                    )}
                    <span className="mt-2 flex flex-wrap gap-2">
                    {[t("सामान चाहिए","Need materials"),t("औज़ार चाहिए","Need tools"),t("फ़ैसला चाहिए","Need a decision"),t("फ़ोन करें","Call me")].map(reason=><button key={reason} className={button+" bg-amber-100"} type="button" onClick={()=>edit({reason})}>{reason}</button>)}
                    </span>
                    <textarea
                      className={field}
                      required
                      maxLength={250}
                      value={draft.reason}
                      onChange={(event) => edit({ reason: event.target.value })}
                    />
                  </label>
                )}
                <p className="text-sm">{t("ज़रूरत हो तो फ़ोटो या आवाज़ भेजें। सिर्फ़ ठेकेदार को जाएगी।","Optional photo or voice note for the contractor only.")}</p>
                <label className={button+" flex cursor-pointer items-center justify-center gap-2 bg-emerald-50 focus-within:ring"}><Camera/>{t("फ़ोटो लें","Take photo")}
                  <input
                    className="sr-only"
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
                <details><summary className="py-2">{t("पहले से रिकॉर्ड की आवाज़ चुनें", "Choose saved audio")}</summary><label>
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
                </details>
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
                        if(!confirm(t("अधूरी रिपोर्ट हटाएँ?","Discard this update?")))return;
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
          onClick={() => {if(confirm(t("आज का काम खत्म हो गया?","Finish your shift for today?")))void mark("out")}}
        >
          {t("दिन का काम खत्म करें", "Check out")}
        </button>
      )}
    </div>
  );
}
