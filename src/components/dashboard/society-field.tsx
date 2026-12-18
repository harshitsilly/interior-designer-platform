"use client";
import { useEffect, useState } from "react";
type Society = { name: string; city: string; locality: string };
export function SocietyField() {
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
    <div style={{ display: "grid", gap: 6 }}>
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
            if (e.key === "Escape") {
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
            maxHeight: 190,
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
      <small>
        Directory suggestions are for address entry. Confirm the site details.
        Missing society? Type it manually.
      </small>
    </div>
  );
}
