async function proposeRoom({ room, width, depth, brief, photo }) {
  if (!brief.trim()) throw Error("Add the requirements from the visit first.");
  if (
    !confirm(
      "Share the brief, dimensions" +
        (photo ? " and plan image" : "") +
        " with OpenRouter and its free model provider? Data may be retained or used for training. Only share redacted samples you have permission to use.",
    )
  )
    return;
  const f = new FormData();
  for (const [k, v] of Object.entries({
    kind: "layout",
    room,
    width,
    depth,
    brief,
    consent: "yes",
  }))
    f.set(k, String(v));
  if (photo) {
    const bitmap = await createImageBitmap(photo);
    const c = document.createElement("canvas"),
      s = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    c.width = Math.round(bitmap.width * s);
    c.height = Math.round(bitmap.height * s);
    c.getContext("2d").drawImage(bitmap, 0, 0, c.width, c.height);
    bitmap.close();
    const image = await new Promise((resolve) =>
      c.toBlob(resolve, "image/jpeg", 0.82),
    );
    if (!image) throw Error("Could not read plan image.");
    f.set("image", image, "plan.jpg");
  }
  const r = await fetch("/api/interior-ai", { method: "POST", body: f });
  const json = await r.json().catch(() => null);
  if (!r.ok || !json?.data)
    throw Error(json?.error || "No draft returned. Try again.");
  const { summary, items, skipped } = json.data;
  const info = [
    summary,
    items.map((i) => i.type + " · " + i.w + " × " + i.d + " mm").join("\n"),
    skipped ? skipped + " unsuitable placements omitted." : "",
    "Use this draft? It replaces the current working layout. Check access, services and openings before site use.",
  ]
    .filter(Boolean)
    .join("\n\n");
  if (confirm(info)) return items;
}
