import pg from "pg";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
    || `postgres://${process.env.DATABASE_USER}:${process.env.DATABASE_PASSWORD}@${process.env.DATABASE_HOST}:${process.env.DATABASE_PORT || 5432}/${process.env.DATABASE_NAME}`,
});

async function seed() {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await client.query(
      `INSERT INTO items (name, description)
       VALUES ($1, $2)`,
      ["Sample Item 1", "This is the first sample item"],
    );

    await client.query(
      `INSERT INTO items (name, description)
       VALUES ($1, $2)`,
      ["Sample Item 2", "This is the second sample item"],
    );

    await client.query("COMMIT");
    console.log("Seed complete");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Seed failed", err);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
