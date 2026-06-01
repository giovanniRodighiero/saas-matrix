import { http, HttpResponse } from "msw";

const mockItems = [
  { id: 1, name: "Example Item 1", description: "A sample item", created_at: "2026-01-01T00:00:00Z", updated_at: "2026-01-01T00:00:00Z" },
  { id: 2, name: "Example Item 2", description: "Another sample item", created_at: "2026-01-02T00:00:00Z", updated_at: "2026-01-02T00:00:00Z" },
];

export const handlers = [
  http.get("*/api/items", ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page") ?? 1);
    const limit = Number(url.searchParams.get("limit") ?? 20);

    return HttpResponse.json({
      data: mockItems,
      metadata: {
        total: mockItems.length,
        page,
        page_size: limit,
        total_pages: Math.ceil(mockItems.length / limit),
      },
    });
  }),

  http.get("*/api/items/:id", ({ params }) => {
    const item = mockItems.find((i) => i.id === Number(params.id));
    if (!item) {
      return HttpResponse.json({ code: "NOT_FOUND", message: "Item not found" }, { status: 404 });
    }
    return HttpResponse.json(item);
  }),

  http.post("*/api/items", async ({ request }) => {
    const body = await request.json() as { name: string; description?: string };
    const newItem = {
      id: mockItems.length + 1,
      name: body.name,
      description: body.description ?? null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    mockItems.push(newItem);
    return HttpResponse.json(newItem, { status: 201 });
  }),
];
