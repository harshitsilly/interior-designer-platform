"use client";

import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type MediaUploadProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  canEdit?: boolean;
};

export function MediaUpload({
  value,
  onChange,
  label = "Media URL",
  canEdit = true,
}: MediaUploadProps) {
  const previewType = useMemo(() => {
    const lower = value.toLowerCase();
    if (/\.(png|jpg|jpeg|gif|webp|svg)$/.test(lower)) return "image";
    if (/\.(mp4|mov|webm)$/.test(lower)) return "video";
    return "link";
  }, [value]);

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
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
                fileInput.accept = "image/*,video/*";
                fileInput.onchange = () => {
                  const file = fileInput.files?.[0] ?? null;
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    const next =
                      typeof reader.result === "string" ? reader.result : "";
                    onChange(next);
                  };
                  reader.readAsDataURL(file);
                };
                fileInput.click();
              }}
            >
              Upload media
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
        <div className="rounded-md border border-neutral-200 p-2 dark:border-neutral-800">
          {previewType === "image" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt="Uploaded media preview"
              className="max-h-48 rounded object-cover"
            />
          ) : previewType === "video" ? (
            <video src={value} controls className="max-h-48 w-full rounded" />
          ) : (
            <a
              href={value}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-blue-600 underline"
            >
              Preview media link
            </a>
          )}
        </div>
      ) : null}
    </div>
  );
}
