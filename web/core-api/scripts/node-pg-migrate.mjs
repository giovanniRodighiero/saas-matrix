export default {
  databaseUrl: process.env.DATABASE_URL
    || `postgres://${process.env.DATABASE_USER}:${process.env.DATABASE_PASSWORD}@${process.env.DATABASE_HOST}:${process.env.DATABASE_PORT || 5432}/${process.env.DATABASE_NAME}`,
  dir: "migrations",
  migrationsTable: "pgmigrations",
  direction: "up" as const,
};
