"use client";

export type ApiEnvelope<T> = {
  data: T;
};

export type PaginatedItems<T> = {
  items: T[];
  page: number;
  limit: number;
};

export async function apiGet<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "no-store" });
  const json = (await response.json()) as ApiEnvelope<T> | { error: string };
  if (!response.ok || !("data" in json)) {
    throw new Error("error" in json ? json.error : "Request failed");
  }
  return json.data;
}

export function toQueryString(params: Record<string, string | undefined>) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) search.set(key, value);
  });

  const query = search.toString();
  return query ? `?${query}` : "";
}

export async function apiPost<T, B extends object>(
  url: string,
  body: B,
): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = (await response.json()) as ApiEnvelope<T> | { error: string };
  if (!response.ok || !("data" in json)) {
    throw new Error("error" in json ? json.error : "Request failed");
  }
  return json.data;
}

export async function apiPatch<T, B extends object>(
  url: string,
  body: B,
): Promise<T> {
  const response = await fetch(url, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = (await response.json()) as ApiEnvelope<T> | { error: string };
  if (!response.ok || !("data" in json)) {
    throw new Error("error" in json ? json.error : "Request failed");
  }
  return json.data;
}
