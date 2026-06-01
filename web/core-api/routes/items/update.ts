import { ErrorResponse, ItemSchema, UpdateItemRequest } from "@acme/shared";
import { Type } from "@sinclair/typebox";
import type { FastifyInstance } from "fastify";

export default async function (app: FastifyInstance) {
  app.patch(
    "/",
    {
      schema: {
        params: Type.Object({ id: Type.Integer() }),
        body: UpdateItemRequest,
        response: {
          200: ItemSchema,
          404: ErrorResponse,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const { name, description } = request.body;

      const existing = await app.pg.query(
        "SELECT * FROM items WHERE id = $1",
        [id],
      );

      if (existing.rowCount === 0) {
        return reply.status(404).send({
          code: "NOT_FOUND",
          message: "Item not found",
        });
      }

      const updatedName = name ?? existing.rows[0].name;
      const updatedDescription = description ?? existing.rows[0].description;

      const result = await app.pg.query(
        `UPDATE items
         SET name = $1, description = $2, updated_at = NOW()
         WHERE id = $3
         RETURNING *`,
        [updatedName, updatedDescription, id],
      );

      return result.rows[0];
    },
  );
}
