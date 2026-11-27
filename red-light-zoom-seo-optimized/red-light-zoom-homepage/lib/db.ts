import { Pool } from "pg";

const globalForPg = globalThis as unknown as { redlightPool?: Pool };

export function getPool() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_NOT_CONFIGURED");
  if (!globalForPg.redlightPool) {
    globalForPg.redlightPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined,
      max: 5,
      connectionTimeoutMillis: 5000,
    });
  }
  return globalForPg.redlightPool;
}
