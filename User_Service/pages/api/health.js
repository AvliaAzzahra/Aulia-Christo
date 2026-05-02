import { Client } from "pg";

export default async function handler(req, res) {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false,
    },
  });

  try {
    await client.connect();

    const result = await client.query("SELECT NOW()");

    await client.end();

    return res.status(200).json({
      ok: true,
      status: "healthy",
      timestamp: new Date().toISOString(),
      database: {
        ok: true,
        message: `Ini User Service. Server time: ${result.rows[0].now}`,
      },
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      status: "error",
      database: {
        ok: false,
      },
      error: error.message,
    });
  }
}