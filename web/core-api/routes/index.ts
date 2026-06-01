import type { FastifyInstance } from "fastify";

import rootRoutes from "./items/index.ts";

export default async function (app: FastifyInstance) {
  app.get("/", async () => ({ message: "Hello from core-api!" }));

  app.get("/health", async () => ({
    status: "ok",
    timestamp: new Date().toISOString(),
  }));
}
