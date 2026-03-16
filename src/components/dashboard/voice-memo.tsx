"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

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
  function handleFileUpload(file: File | null) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const next = typeof reader.result === "string" ? reader.result : "";
      onChange(next);
    };
    reader.readAsDataURL(file);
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
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                const fileInput = document.createElement("input");
                fileInput.type = "file";
                fileInput.accept = "audio/*";
                fileInput.onchange = () => {
                  const nextFile = fileInput.files?.[0] ?? null;
                  handleFileUpload(nextFile);
                };
                fileInput.click();
              }}
            >
              Upload voice memo
            </Button>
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
        <audio src={value} controls className="w-full" />
      ) : (
        <p className="text-xs text-neutral-500">No voice memo attached</p>
      )}
    </div>
  );
}
