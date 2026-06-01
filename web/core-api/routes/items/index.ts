import type { FastifyInstance } from "fastify";

import listItems from "./list.ts";
import getItem from "./get.ts";
import createItem from "./create.ts";
import updateItem from "./update.ts";
import deleteItem from "./delete.ts";

export default async function (app: FastifyInstance) {
  await app.register(listItems, { prefix: "/items" });
  await app.register(getItem, { prefix: "/items" });
  await app.register(createItem, { prefix: "/items" });
  await app.register(updateItem, { prefix: "/items/:id" });
  await app.register(deleteItem, { prefix: "/items/:id" });
}
