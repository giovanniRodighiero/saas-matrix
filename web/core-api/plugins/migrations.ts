import FastifyPlugin from "fastify-plugin";
import pgMigrate from "node-pg-migrate";
import pg from "pg";

const migrationsPlugin = FastifyPlugin(
  async (app) => {
    const connectionString = app.config.DATABASE_URL
      || `postgres://${app.config.DATABASE_USER}:${app.config.DATABASE_PASSWORD}@${app.config.DATABASE_HOST}:${app.config.DATABASE_PORT}/${app.config.DATABASE_NAME}`;

    const pool = new pg.Pool({ connectionString });
    const client = await pool.connect();

    try {
      await pgMigrate({
        db: client,
        direction: "up",
        dir: "migrations",
        migrationsTable: "pgmigrations",
      });
    } finally {
      client.release();
      await pool.end();
    }
  },
  { name: "migrations", dependencies: ["database"] },
);

export default migrationsPlugin;
