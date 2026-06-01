import FastifyPlugin from "fastify-plugin";
import postgres from "@fastify/postgres";

function buildConnectionUrl(config: {
  DATABASE_URL?: string;
  DATABASE_HOST?: string;
  DATABASE_PORT?: number;
  DATABASE_NAME?: string;
  DATABASE_USER?: string;
  DATABASE_PASSWORD?: string;
  DATABASE_SSL?: string;
}): string {
  if (config.DATABASE_URL) {
    return config.DATABASE_URL;
  }

  const sslParam = config.DATABASE_SSL === "true" ? "?sslmode=require" : "";
  return `postgres://${config.DATABASE_USER}:${config.DATABASE_PASSWORD}@${config.DATABASE_HOST}:${config.DATABASE_PORT}/${config.DATABASE_NAME}${sslParam}`;
}

declare module "fastify" {
  interface FastifyInstance {
    checkDatabaseHealth: () => Promise<void>;
  }
}

const databasePlugin = FastifyPlugin(
  async (app) => {
    const connectionString = buildConnectionUrl(app.config);

    await app.register(postgres, {
      connectionString,
    });

    app.decorate("checkDatabaseHealth", async () => {
      const client = await app.pg.connect();
      try {
        await client.query("SELECT 1");
      } finally {
        client.release();
      }
    });

    await app.checkDatabaseHealth();
  },
  { name: "database", dependencies: ["config"] },
);

export default databasePlugin;
