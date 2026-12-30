"use client";
import { useState, useCallback, useEffect, type FormEvent } from "react";
import { Camera, Upload, ScanText } from "lucide-react";
import { readBill, type Entry } from "@/lib/project-diary";
import { indiaDay } from "@/lib/daily";

async function resize(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2100 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob && blob.size <= 3500000 ? resolve(blob) : reject()),
      "image/jpeg",
      0.85,
    ),
  );
}

// Isolate the on-demand OCR runtime from session cookies, application DOM and storage.
function recognize(image: Blob) {
  return new Promise<string>((resolve, reject) => {
    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.sandbox.add("allow-scripts");
    const port = new MessageChannel();
    function done(text?: string) {
      clearTimeout(timer);
      port.port1.close();
      frame.remove();
      if (text?.trim()) resolve(text.trim());
      else reject();
    }
    const timer = setTimeout(() => done(), 90000);
    port.port1.onmessage = (e) =>
      done(typeof e.data === "string" ? e.data : "");
    frame.onload = () =>
      frame.contentWindow?.postMessage(image, "*", [port.port2]);
    frame.srcdoc =
      '<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\' \'wasm-unsafe-eval\' https://cdn.jsdelivr.net; worker-src blob:; connect-src https://cdn.jsdelivr.net blob:; img-src blob: data:"><script src="https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js"></script><script>onmessage=async e=>{try{const worker=await Tesseract.createWorker("eng+hin",1,{cacheMethod:"none",workerPath:"https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/worker.min.js",corePath:"https://cdn.jsdelivr.net/npm/tesseract.js-core@6.0.0"});const result=await worker.recognize(e.data);e.ports[0].postMessage(result.data.text);await worker.terminate()}catch{e.ports[0].postMessage("")}}</script>';
    document.body.appendChild(frame);
  });
}

const field =
  "block w-full mt-1 rounded-lg border border-stone-300 bg-white p-3 text-base font-normal";
const secondary =
  "flex items-center justify-center gap-2 rounded-lg border border-emerald-800/30 bg-white px-3 py-3 font-medium cursor-pointer";
export default function Diary({ id, ai }: { id: string; ai:boolean }) {
  const url = "/api/projects/" + encodeURIComponent(id) + "/diary";
  const [entries, setEntries] = useState<Entry[]>([]);
  const [more, setMore] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [kind, setKind] = useState<Entry["kind"]>("Bill");
  const [day, setDay] = useState(() => indiaDay(new Date()));
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [photo, setPhoto] = useState<Blob>();
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!photo) {
      setPreview("");
      return;
    }
    const src = URL.createObjectURL(photo);
    setPreview(src);
    return () => URL.revokeObjectURL(src);
  }, [photo]);
  const load = useCallback(
    async (offset: number) => {
      setFetching(true);
      setLoadError(false);
      try {
        const res = await fetch(url + "?offset=" + offset, {
          cache: "no-store",
        });
        if (!res.ok) throw Error();
        const result = await res.json();
        setEntries((prev) =>
          offset ? [...prev, ...result.items] : result.items,
        );
        setMore(result.more);
      } catch {
        setLoadError(true);
      } finally {
        setFetching(false);
      }
    },
    [url],
  );
  useEffect(() => {
    void load(0);
  }, [load]);
  async function choose(file?: File) {
    if (!file) return;
    setBusy(true);
    setMessage("Preparing photo…");
    setPhoto(undefined);
    try {
      setPhoto(await resize(file));
      setMessage("Photo attached. Check the details before saving.");
    } catch {
      setMessage("Could not open the photo. Try a smaller JPEG or PNG.");
    } finally {
      setBusy(false);
    }
  }
  async function scanAI() {
    if (
      !photo ||
      busy ||
      !confirm(
        "Send this photo to OpenRouter and its AI provider? They may retain or train on the image. Use only redacted bills you have permission to share.",
      )
    )
      return;
    setBusy(true);
    setMessage("Reading bill with AI…");
    try {
      const f = new FormData();
      f.set("kind", "bill");
      f.set("consent", "yes");
      f.set("image", photo, "bill.jpg");
      const r = await fetch("/api/interior-ai", { method: "POST", body: f });
      const { data, error } = await r.json();
      if (!r.ok) {
        if ([429, 502, 503, 504].includes(r.status)) {
          await scan(error || "AI unavailable.");
          return;
        }
        setMessage(error || "AI unavailable. Try Read text.");
        return;
      }
      const total = data.amount == null ? "" : Number(data.amount).toFixed(2);
      const validDay = data.day && data.day <= indiaDay(new Date());
      const note = [
        data.vendor,
        data.summary,
        total ? "AI total ₹" + total : "Total unclear",
        validDay ? data.day : "Date unclear",
      ]
        .filter(Boolean)
        .join(" · ");
      if (
        !confirm(
          note +
            "\n\nUse these details? Check the bill before saving. Existing totals are preserved.",
        )
      )
        return;
      setText((t) => [t, note].filter(Boolean).join("\n").slice(0, 6000));
      if (total && !amount) setAmount(total);
      if (validDay) setDay(data.day);
      setMessage("Review date and amount. Nothing has been saved yet.");
    } catch {
      await scan("AI connection failed.");
    } finally {
      setBusy(false);
    }
  }
  async function scan(fallback?: string) {
    if (!photo) return;
    setBusy(true);
    setMessage(
      (fallback ? fallback + " Switching to on-device OCR. " : "") +
      "Reading English and Hindi. The first scan downloads language files…",
    );
    try {
      const transcript = await recognize(photo);
      setText((t) => [t, transcript].filter(Boolean).join("\n").slice(0, 6000));
      const bill = readBill(transcript);
      if (kind === "Bill" && bill.amount && !amount) setAmount(bill.amount);
      if (bill.day) setDay(bill.day);
      setMessage(
        (fallback ? "On-device OCR completed. " : "") +
        "Check the text, date and total carefully. Handwriting can be inaccurate.",
      );
    } catch {
      setMessage(
        "No readable text or scanner unavailable. Type the details or save the photo alone.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function save(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("Saving…");
    try {
      const form = new FormData();
      form.set("kind", kind);
      form.set("day", day);
      form.set("text", text);
      form.set("amount", kind === "Bill" ? amount : "");
      if (photo) form.set("photo", photo, "capture.jpg");
      const res = await fetch(url, { method: "POST", body: form });
      const result = await res.json();
      if (!res.ok) {
        setMessage(result.error || "Could not save. Try again.");
        return;
      }
      setEntries((prev) => [result, ...prev]);
      setPhoto(undefined);
      setText("");
      setAmount("");
      setDay(indiaDay(new Date()));
      setMessage("Saved to your project diary.");
    } catch {
      setMessage(
        "Could not confirm save. Check your connection and diary before retrying.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="my-5 grid gap-5 lg:grid-cols-2 text-emerald-950">
      <form
        onSubmit={save}
        className="self-start rounded-2xl bg-white border border-stone-200 p-5"
      >
        <h2 className="text-xl font-semibold">Project diary</h2>
        <p className="mb-5 mt-1 text-sm text-stone-600">
          For this contractor account only. Entries won’t update client
          payments.
        </p>
        <fieldset disabled={busy} className="grid gap-4 disabled:opacity-70">
          <div className="flex flex-wrap gap-2">
            {(["Bill", "Site photo", "Note"] as const).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                className={
                  "rounded-full px-4 py-2 " +
                  (kind === k ? "bg-emerald-900 text-white" : "bg-stone-100")
                }
                onClick={() => setKind(k)}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[true, false].map((camera) => (
              <label
                key={String(camera)}
                className={secondary + " focus-within:ring-2"}
              >
                {camera ? <Camera size={18} /> : <Upload size={18} />}
                {camera ? "Camera" : "Upload"}
                <input
                  className="sr-only"
                  type="file"
                  accept="image/*"
                  capture={camera ? "environment" : undefined}
                  onChange={(e) => {
                    void choose(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </label>
            ))}
          </div>
          {preview && (
            <>
              <a
                href={preview}
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg bg-stone-100 h-48 bg-contain bg-center bg-no-repeat"
                style={{ backgroundImage: "url(" + preview + ")" }}
                aria-label="Enlarge photo"
              />
              {kind === "Bill" && ai && (
                <div className="grid gap-2">
                  <button type="button" className={secondary} onClick={scanAI}>
                    Scan bill with AI
                  </button>
                  <small>A successful scan uses one monthly bill credit.</small>
                  <small>
                    For private documents, use Read text on this device.
                  </small>
                </div>
              )}
              <div className="flex gap-3">
                <button type="button" className={secondary} onClick={() => void scan()}>
                  <ScanText size={18} /> Read text
                </button>
                <button
                  type="button"
                  className="underline"
                  onClick={() => {
                    setPhoto(undefined);
                    setMessage("");
                  }}
                >
                  Remove photo
                </button>
              </div>
            </>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <label>
              Date
              <input
                required
                className={field}
                type="date"
                value={day}
                onChange={(e) => setDay(e.target.value)}
              />
            </label>
            {kind === "Bill" && (
              <label>
                Bill total (₹)
                <input
                  className={field}
                  inputMode="decimal"
                  placeholder="Optional"
                  pattern="[0-9]{1,10}([.][0-9]{1,2})?"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </label>
            )}
          </div>
          <label>
            Diary notes
            <textarea
              rows={4}
              maxLength={6000}
              className={field}
              placeholder="Type a note or read text from a photo"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </label>
          <p role="status" className="text-sm">
            {message}
          </p>
          <button
            disabled={fetching || (!photo && !text.trim())}
            type="submit"
            className="rounded-lg bg-emerald-900 p-3 text-white font-semibold disabled:opacity-40"
          >
            Save to diary
          </button>
        </fieldset>
      </form>
      <div className="min-w-0 space-y-3">
        <h2 className="text-lg font-semibold">Recently added</h2>
        {entries.map((row) => (
          <article
            className="rounded-xl bg-white p-4 border border-stone-200"
            key={row.id}
          >
            <div className="flex flex-wrap gap-2 justify-between">
              <strong>
                {row.kind}{" "}
                {row.amount &&
                  "· ₹" + Number(row.amount).toLocaleString("en-IN")}
              </strong>
              <time>{row.day.split("-").reverse().join("/")}</time>
            </div>
            <p className="whitespace-pre-wrap break-words my-2">{row.text}</p>
            {row.kind === "Bill" && (
              <a
                className={secondary}
                href={
                  "/contractor/money?" +
                  new URLSearchParams({
                    projectId: id,
                    bill: row.id,
                    day: row.day,
                    amount: String(row.amount || ""),
                  })
                }
              >
                Review as expense →
              </a>
            )}
            {row.photo && (
              <a
                href={url + "?photo=" + row.id}
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                View photo ↗
              </a>
            )}
          </article>
        ))}
        {fetching ? (
          <p>Opening diary…</p>
        ) : loadError ? (
          <button className={secondary} onClick={() => load(entries.length)}>
            Couldn’t load entries · Retry
          </button>
        ) : !entries.length ? (
          <p>Your saved photos, bills and notes will appear here.</p>
        ) : more ? (
          <button className={secondary} onClick={() => load(entries.length)}>
            Load more
          </button>
        ) : null}
      </div>
    </section>
  );
}
