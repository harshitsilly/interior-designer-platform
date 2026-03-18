"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AudioPlayer } from "@/components/ui/audio-player";
import { FileUpload } from "@/components/ui/file-upload";

type VoiceMemoFieldProps = {
  value: string;
  onChange: (value: string) => void;
  canEdit?: boolean;
};

export function VoiceMemoField({
  value,
  onChange,
  canEdit = true,
}: VoiceMemoFieldProps) {
  const [uploading, setUploading] = useState(false);

  async function handleFileUpload(file: File | null) {
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", "voice-memos");

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload file");
      }

      const data = await response.json();
      onChange(data.url);
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload voice memo. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Voice Memo URL</label>
      {canEdit ? (
        <>
          <Input
            type="url"
            placeholder="https://..."
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />
          <div className="flex flex-wrap items-center gap-2">
            <FileUpload
              accept="audio/*"
              label={uploading ? "Uploading..." : "Upload voice memo"}
              onFileSelect={handleFileUpload}
              disabled={uploading}
            />
            {value ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onChange("")}
              >
                Clear
              </Button>
            ) : null}
          </div>
        </>
      ) : null}
      {value ? (
        <AudioPlayer src={value} className="w-full" />
      ) : (
        <p className="text-xs text-neutral-500">No voice memo attached</p>
      )}
    </div>
  );
}
