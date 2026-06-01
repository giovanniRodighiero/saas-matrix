import cors from "@fastify/cors";
import Fastify from "fastify";

import configPlugin from "./plugins/config.ts";
import databasePlugin from "./plugins/database.ts";
import migrationsPlugin from "./plugins/migrations.ts";
import itemRoutes from "./routes/items/index.ts";
import rootRoutes from "./routes/index.ts";

const app = Fastify({
  logger: {
    level: process.env.LOG_LEVEL ?? "info",
  },
});

await app.register(configPlugin);
await app.register(cors, {
  origin: app.config.CORS_ORIGIN.split(","),
});
await app.register(databasePlugin);
await app.register(migrationsPlugin);
await app.register(rootRoutes, { prefix: "/api" });
await app.register(itemRoutes, { prefix: "/api" });

await app.listen({ port: app.config.PORT, host: app.config.HOST });
