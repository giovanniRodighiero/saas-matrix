import { CreateItemRequest, ItemSchema } from "@acme/shared";
import type { FastifyInstance } from "fastify";

export default async function (app: FastifyInstance) {
  app.post(
    "/",
    {
      schema: {
        body: CreateItemRequest,
        response: {
          201: ItemSchema,
        },
      },
    },
    async (request, reply) => {
      const { name, description } = request.body;

      const result = await app.pg.query(
        `INSERT INTO items (name, description)
         VALUES ($1, $2)
         RETURNING *`,
        [name, description ?? null],
      );

      return reply.status(201).send(result.rows[0]);
    },
  );
}
