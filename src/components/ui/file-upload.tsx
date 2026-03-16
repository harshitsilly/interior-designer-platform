"use client";

import { type ChangeEvent } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FileUploadProps = {
  accept?: string;
  label?: string;
  onFileSelect: (file: File | null) => void;
  className?: string;
  disabled?: boolean;
};

export function FileUpload({
  accept,
  label = "Choose file",
  onFileSelect,
  className,
  disabled,
}: FileUploadProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onFileSelect(event.target.files?.[0] ?? null);
    event.target.value = "";
  }

  return (
    <label className={cn("inline-flex", className)}>
      <input
        type="file"
        accept={accept}
        className="sr-only"
        onChange={handleChange}
        disabled={disabled}
      />
      <Button type="button" variant="outline" size="sm" disabled={disabled}>
        {label}
      </Button>
    </label>
  );
}
