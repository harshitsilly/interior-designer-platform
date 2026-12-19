"use client";
import { Mic } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { voiceLimit, voiceTypes } from "@/lib/worker-report";

export function WorkerVoice({
  hi,
  onRecord,
  onBusy,
}: {
  hi: boolean;
  onRecord: (file: File) => void;
  onBusy: (recording: boolean) => void;
}) {
  const recorder = useRef<MediaRecorder | null>(null),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (timer.current) clearTimeout(timer.current);
      const active = recorder.current;
      if (active?.state === "recording") active.stop();
      active?.stream.getTracks().forEach((track) => track.stop());
    };
  }, []);
  async function start() {
    if (recorder.current) return;
    let stream: MediaStream | undefined;
    setError(false);
    onBusy(true);
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      const mimeType = ["audio/webm", "audio/mp4", "audio/ogg"].find((type) =>
        MediaRecorder.isTypeSupported(type),
      );
      const active = new MediaRecorder(stream, {
        mimeType,
        audioBitsPerSecond: 32000,
      });
      const chunks: Blob[] = [];
      recorder.current = active;
      active.ondataavailable = ({ data }) => {
        if (data.size) chunks.push(data);
      };
      active.onstop = () => {
        if (timer.current) clearTimeout(timer.current);
        active.stream.getTracks().forEach((track) => track.stop());
        recorder.current = null;
        if (!mounted.current) return;
        setRecording(false);
        onBusy(false);
        const type = active.mimeType.split(";")[0];
        const file = new File(chunks, "voice-note", { type });
        if (
          file.size &&
          file.size <= voiceLimit &&
          voiceTypes.some((option) => option === type)
        )
          onRecord(file);
        else setError(true);
      };
      active.start();
      setRecording(true);
      timer.current = setTimeout(() => {
        if (active.state === "recording") active.stop();
      }, 30000);
    } catch {
      recorder.current = null;
      stream?.getTracks().forEach((track) => track.stop());
      if (mounted.current) {
        setRecording(false);
        setError(true);
        onBusy(false);
      }
    }
  }
  return (
    <div>
      <button
        type="button"
        className="flex w-full items-center justify-center gap-2 min-h-14 rounded-xl bg-emerald-50 px-3 font-semibold text-emerald-900"
        onClick={() => (recording ? recorder.current?.stop() : void start())}
      >
        <Mic/>{recording
          ? hi
            ? "रिकॉर्डिंग रोकें"
            : "Stop recording"
          : hi
            ? "बोलकर बताएं"
            : "Record voice note"}
      </button>
      {error && (
        <p role="alert" className="text-sm text-red-800">
          {hi
            ? "रिकॉर्डिंग नहीं हुई। माइक्रोफ़ोन की अनुमति देखें या ऑडियो फ़ाइल चुनें।"
            : "Recording failed. Check microphone permission or choose an audio file."}
        </p>
      )}
    </div>
  );
}
