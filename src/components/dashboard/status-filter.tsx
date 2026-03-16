"use client";

import { Select } from "@/components/ui/select";

type StatusFilterProps<T extends readonly string[]> = {
  value: string;
  statuses: T;
  onChange: (value: string) => void;
  label?: string;
};

export function StatusFilter<T extends readonly string[]>({
  value,
  statuses,
  onChange,
  label = "Status",
}: StatusFilterProps<T>) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-neutral-600 dark:text-neutral-400">{label}</span>
      <Select
        className="w-48"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">All</option>
        {statuses.map((status) => (
          <option key={status} value={status}>
            {status.replaceAll("_", " ")}
          </option>
        ))}
      </Select>
    </label>
  );
}
