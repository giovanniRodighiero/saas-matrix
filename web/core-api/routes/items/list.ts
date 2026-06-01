import {
  ItemSchema,
  ItemsListResponse,
  PaginationQuery,
} from "@acme/shared";
import { Type } from "@sinclair/typebox";
import type { FastifyInstance } from "fastify";

export default async function (app: FastifyInstance) {
  app.get(
    "/",
    {
      schema: {
        querystring: PaginationQuery,
        response: {
          200: ItemsListResponse,
        },
      },
    },
    async (request) => {
      const { page, limit } = request.query;
      const offset = (page - 1) * limit;

      const countResult = await app.pg.query("SELECT COUNT(*) FROM items");
      const total = Number(countResult.rows[0].count);

      const result = await app.pg.query(
        "SELECT * FROM items ORDER BY created_at DESC LIMIT $1 OFFSET $2",
        [limit, offset],
      );

      return {
        data: result.rows,
        metadata: {
          total,
          page,
          page_size: limit,
          total_pages: Math.ceil(total / limit),
        },
      };
    },
  );
}
