import { Type, type Static } from "@sinclair/typebox";

// =============================================
// Example: Item domain
// =============================================

export const ItemSchema = Type.Object({
  id: Type.Integer(),
  name: Type.String(),
  description: Type.Union([Type.String(), Type.Null()]),
  created_at: Type.String({ format: "date-time" }),
  updated_at: Type.String({ format: "date-time" }),
});

export const CreateItemRequest = Type.Object({
  name: Type.String({ minLength: 1 }),
  description: Type.Optional(Type.String()),
});

export const UpdateItemRequest = Type.Object({
  name: Type.Optional(Type.String({ minLength: 1 })),
  description: Type.Optional(Type.String()),
});

// Pagination
export const PaginationQuery = Type.Object({
  page: Type.Integer({ minimum: 1, default: 1 }),
  limit: Type.Integer({ minimum: 1, maximum: 100, default: 20 }),
});

export const PaginationMetadata = Type.Object({
  total: Type.Integer(),
  page: Type.Integer(),
  page_size: Type.Integer(),
  total_pages: Type.Integer(),
});

export const ItemsListResponse = Type.Object({
  data: Type.Array(ItemSchema),
  metadata: PaginationMetadata,
});

// Error codes
export const ErrorCode = {
  NOT_FOUND: "NOT_FOUND",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;

export const ErrorResponse = Type.Object({
  code: Type.String(),
  message: Type.String(),
});

// Derive TypeScript types
export type Item = Static<typeof ItemSchema>;
export type CreateItemRequest = Static<typeof CreateItemRequest>;
export type UpdateItemRequest = Static<typeof UpdateItemRequest>;
export type PaginationMetadata = Static<typeof PaginationMetadata>;
export type PaginationQuery = Static<typeof PaginationQuery>;
export type ItemsListResponse = Static<typeof ItemsListResponse>;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];
export type ErrorResponse = Static<typeof ErrorResponse>;
