"use strict";

const survey = (id) => document.getElementById(id);
let recording = null;
window.addEventListener("survey-recorded", (event) => {
  recording = event.detail;
  survey("transcribe").hidden = false;
});

function readDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read the recording."));
    reader.readAsDataURL(file);
  });
}
async function callAi(action, data) {
  const response = await fetch("/api/survey-ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action, data,
      model: action === "draft" ? survey("draft-model").value : undefined,
    }),
  });
  const result = await response.json();
  survey("ai-sign-in").hidden =
    response.status !== 401 && response.status !== 403;
  if (!response.ok)
    throw new Error(result.error || "AI couldn't complete the request.");
  return result;
}
function canShare() {
  if (survey("ai-consent").checked) return true;
  survey("design-status").textContent =
    "Confirm that you have permission to share these inputs with the AI service.";
  survey("ai-consent").focus();
  return false;
}
survey("transcribe").onclick = async () => {
  if (!recording || !canShare()) return;
  const button = survey("transcribe");
  const status = survey("capture-status");
  button.disabled = true;
  status.textContent = "Transcribing the recording…";
  try {
    if (recording.size > 1450000)
      throw new Error("This recording is too large. Try a shorter clip.");
    const audio = (await readDataUrl(recording)).split(",")[1];
    const mediaType = recording.type.split(";")[0];
    const result = await callAi("transcribe", {
      audio,
      mediaType,
      consent: true,
    });
    if (!result.text)
      throw new Error("The model couldn't find any speech in this recording.");
    const brief = survey("brief");
    brief.value = [brief.value.trim(), result.text]
      .filter(Boolean)
      .join("\n\n")
      .slice(0, 3000);
    status.textContent =
      "Transcript added to the brief. Review it before generating.";
  } catch (error) {
    status.textContent =
      error.message || "Could not transcribe. Add the requirements manually.";
  } finally {
    button.disabled = false;
  }
};

function imageFrom(media, width, height) {
  const scale = Math.min(1, 1000 / Math.max(width, height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser cannot prepare images for AI.");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(media, 0, 0, canvas.width, canvas.height);
  const jpeg = canvas.toDataURL("image/jpeg", 0.68);
  if (jpeg.length > 260000)
    throw new Error("A reference image is too large. Try a smaller image.");
  return jpeg;
}
function waitForMedia(media, event) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      cleanup();
      reject(
        new Error(
          "The media could not be decoded. Try a compatible video or uncheck visual references.",
        ),
      );
    }, 4500);
    function cleanup() {
      clearTimeout(timer);
      media.removeEventListener(event, ready);
      media.removeEventListener("error", failed);
    }
    function ready() {
      cleanup();
      resolve();
    }
    function failed() {
      cleanup();
      reject(new Error("The browser cannot read this media file."));
    }
    media.addEventListener(event, ready, { once: true });
    media.addEventListener("error", failed, { once: true });
  });
}
async function references() {
  if (!survey("visuals").checked) return [];
  const images = [];
  const plan = survey("plan-image");
  if (!plan.hidden) {
    if (!plan.complete) await waitForMedia(plan, "load");
    if (!plan.naturalWidth)
      throw new Error("The floor-plan image could not be read.");
    images.push(imageFrom(plan, plan.naturalWidth, plan.naturalHeight));
  }
  const video = survey("walkthrough");
  if (!video.hidden) {
    if (video.readyState < 2) await waitForMedia(video, "loadeddata");
    if (!Number.isFinite(video.duration) || video.duration < 0.1)
      throw new Error("Choose a walkthrough video with a readable duration.");
    const time = video.currentTime;
    video.pause();
    try {
      for (const ratio of [0.18, 0.52, 0.82]) {
        const target = video.duration * ratio;
        if (Math.abs(target - video.currentTime) > 0.02) {
          const ready = waitForMedia(video, "seeked");
          video.currentTime = target;
          await ready;
        }
        images.push(imageFrom(video, video.videoWidth, video.videoHeight));
      }
    } finally {
      video.currentTime = time;
    }
  }
  return images;
}
const form = survey("measure");
let draft = null;
form.onsubmit = async (event) => {
  event.preventDefault();
  if (!canShare() || !form.reportValidity()) return;
  const brief = survey("brief").value.trim();
  if (brief.length < 5) {
    survey("design-status").textContent =
      "Add the requirements or transcribe a recording first.";
    survey("brief").focus();
    return;
  }
  const button = survey("generate");
  const status = survey("design-status");
  const measurements = {
    width: Number(survey("width").value),
    depth: Number(survey("depth").value),
    room: survey("room").value,
  };
  button.disabled = true;
  survey("ai-result").hidden = true;
  status.textContent = "Generating an AI layout for the measured room…";
  try {
    const refs = await references();
    if (!survey("ai-consent").checked)
      throw new Error("AI sharing was turned off.");
    draft = await callAi("draft", {
      ...measurements,
      brief,
      refs,
      verified: true,
      consent: true,
    });
    survey("ai-summary").textContent = draft.summary;
    survey("ai-measurement").textContent =
      draft.layout.width + " × " + draft.layout.depth + " mm";
    survey("ai-verify").replaceChildren(
      ...draft.verify.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      }),
    );
    survey("ai-result").hidden = false;
    status.textContent = (draft.model === "openai/gpt-6.1-sol" ? "GPT-6.1 Sol" : "GPT-4.1 Mini") + " draft ready for review.";
  } catch (error) {
    status.textContent =
      error.message || "AI could not generate a draft. Try again.";
  } finally {
    button.disabled = false;
  }
};
survey("open-draft").onclick = () => {
  if (!draft) return;
  try {
    sessionStorage.setItem(
      "interior-survey-draft",
      JSON.stringify(draft.layout),
    );
    location.href = "/floor-plan.html?survey=1";
  } catch {
    survey("design-status").textContent =
      "This browser could not keep the draft. Allow session storage and try again.";
  }
};
