import { ErrorResponse, ItemSchema } from "@acme/shared";
import { Type } from "@sinclair/typebox";
import type { FastifyInstance } from "fastify";

export default async function (app: FastifyInstance) {
  app.get(
    "/:id",
    {
      schema: {
        params: Type.Object({ id: Type.Integer() }),
        response: {
          200: ItemSchema,
          404: ErrorResponse,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      const result = await app.pg.query(
        "SELECT * FROM items WHERE id = $1",
        [id],
      );

      if (result.rowCount === 0) {
        return reply.status(404).send({
          code: "NOT_FOUND",
          message: "Item not found",
        });
      }

      return result.rows[0];
    },
  );
}
