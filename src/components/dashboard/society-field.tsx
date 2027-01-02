"use client";
import { useEffect, useState } from "react";
type Society = { name: string; city: string; locality: string };
export function SocietyField({inspect=false}:{inspect?:boolean}) {
  const [bhk,setBhk]=useState("");
  const [value, setValue] = useState(""),
    [focused, setFocused] = useState(false),
    [items, setItems] = useState<Society[]>([]),
    [status, setStatus] = useState("");
  useEffect(() => {
    if (!focused || value.trim().length < 2) {
      setItems([]);
      setStatus("");
      return;
    }
    const controller = new AbortController();
    setItems([]);
    setStatus("Searching…");
    const timer = setTimeout(async () => {
      try {
        const r = await fetch("/api/societies?q=" + encodeURIComponent(value), {
          signal: controller.signal,
        });
        if (!r.ok) throw Error();
        const body = await r.json();
        if (!controller.signal.aborted) {
          setItems(body.data.items);
          setStatus(
            body.data.items.length
              ? ""
              : "No match. Your typed address will be used.",
          );
        }
      } catch {
        if (!controller.signal.aborted)
          setStatus("Search unavailable. You can enter any address.");
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [value, focused]);
  return (
    <div style={{ display: "grid", gap: 6 }} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
      <label>
        Society &amp; locality
        <input
          name="society"
          value={value}
          placeholder="Search CRC, Sector 75, Gaur City…"
          maxLength={160}
          autoComplete="off"
          onChange={(e) => {
            setValue(e.target.value);
            setFocused(true);
          }}
          onFocus={() => setFocused(true)}
          onKeyDown={(e) => {
            if (focused && e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              setFocused(false);
            }
          }}
        />
      </label>
      {focused && status && <small role="status">{status}</small>}
      {focused && items.length > 0 && (
        <div
          aria-label="Society suggestions"
          role="group"
          style={{
            maxHeight: "min(180px,25dvh)",
            overflowY: "auto",
            display: "grid",
            gap: 4,
            border: "1px solid #dce3df",
            padding: 6,
            borderRadius: 8,
          }}
        >
          {items.map((s) => (
            <button
              type="button"
              key={s.city + s.locality + s.name}
              onMouseDown={e=>e.preventDefault()}
              onClick={() => {
                setValue([s.name, s.locality, s.city].join(", "));
                setFocused(false);
              }}
              style={{
                textAlign: "left",
                background: "#f5f7f2",
                color: "#143c31",
                border: "none",
                borderRadius: 6,
                padding: 10,
                width: "100%",
              }}
            >
              <strong>{s.name}</strong>
              <br />
              <small>
                {s.locality} · {s.city}
              </small>
            </button>
          ))}
        </div>
      )}
      <label>Flat configuration<select name="bhk" value={bhk} onFocus={()=>setFocused(false)} onChange={e=>setBhk(e.target.value)}><option value="">Choose BHK (optional)</option>{["1","2","3","4","5","Other"].map(n=><option key={n} value={n}>{n==="Other"?"Other / villa":n+" BHK"}</option>)}</select></label>
      {inspect && /\birish pearls?\b/i.test(value) && bhk==="3" ?
        <details className="in-layout" key={value}>
          <summary>Preview layout · Towers A–B · 1,590 sq ft</summary>
          <img src="/workspace/irish-ab.svg" width="280" height="270" alt="Irish Pearls reference. Three bedrooms, three bathrooms and four open balconies."/>
          <p>Check the tower, entrance and balconies. This is a reference drawing. Verify measurements on site.</p>
          <label><input type="checkbox" name="source" value="irish-ab-1590"/> Start the inspection with this layout</label>
          <small>Leave unchecked to upload another plan at inspection.</small>
        </details>
        : inspect ? <small>Next, choose a matching saved layout or upload your own plan.</small> : null}
      {value.trim()&&bhk&&<a href={"https://www.google.com/search?q="+encodeURIComponent(value+" "+bhk+" BHK official builder floor plan brochure")} target="_blank" rel="noopener noreferrer">Find builder floor plan online ↗</a>}
    </div>
  );
}
