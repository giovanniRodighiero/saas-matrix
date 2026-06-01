import { ErrorResponse } from "@acme/shared";
import { Type } from "@sinclair/typebox";
import type { FastifyInstance } from "fastify";

export default async function (app: FastifyInstance) {
  app.delete(
    "/",
    {
      schema: {
        params: Type.Object({ id: Type.Integer() }),
        response: {
          204: Type.Null(),
          404: ErrorResponse,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      const result = await app.pg.query(
        "DELETE FROM items WHERE id = $1 RETURNING id",
        [id],
      );

      if (result.rowCount === 0) {
        return reply.status(404).send({
          code: "NOT_FOUND",
          message: "Item not found",
        });
      }

      return reply.status(204).send();
    },
  );
}
