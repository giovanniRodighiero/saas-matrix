import type { Item } from "@acme/shared";

import { apiFetch } from "~libs/api/client";

export const itemKeys = {
  all: ["items"] as const,
  list: (page: number, limit: number) => ["items", "list", { page, limit }] as const,
  detail: (id: number) => ["items", "detail", id] as const,
};

export const itemApi = {
  list: (page = 1, limit = 20) =>
    apiFetch<{ data: Item[]; metadata: { total: number; page: number; page_size: number; total_pages: number } }>(
      `/items?page=${page}&limit=${limit}`,
    ),

  getById: (id: number) =>
    apiFetch<Item>(`/items/${id}`),

  create: (data: { name: string; description?: string }) =>
    apiFetch<Item>("/items", { method: "POST", body: data }),
};
