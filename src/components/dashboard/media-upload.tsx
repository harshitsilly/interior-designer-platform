"use client";

import { useState, useMemo } from "react";

import { Button } from "@/components/ui/button";
import { FileUpload } from "@/components/ui/file-upload";
import { Input } from "@/components/ui/input";

type MediaUploadProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  canEdit?: boolean;
  bucket?: string;
};

export function MediaUpload({
  value,
  onChange,
  label = "Media URL",
  canEdit = true,
  bucket = "progress-photos",
}: MediaUploadProps) {
  const [uploading, setUploading] = useState(false);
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
            <FileUpload
              accept="image/*,video/*"
              label={uploading ? "Uploading..." : "Upload media"}
              onFileSelect={async (file) => {
                if (!file) return;
                setUploading(true);
                try {
                  const formData = new FormData();
                  formData.append("file", file);
                  formData.append("bucket", bucket);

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
                  alert("Failed to upload file. Please try again.");
                } finally {
                  setUploading(false);
                }
              }}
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
