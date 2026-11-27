import pg from 'pg';
import { readFile } from 'node:fs/promises';
const { Pool } = pg;
if (!process.env.DATABASE_URL) {
  console.error('Set DATABASE_URL before running npm run db:setup.');
  process.exit(1);
}
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: true } : undefined });
try {
  const schema = await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8');
  await pool.query(schema);
  console.log('Red-light Zoom tables are ready.');
} catch (error) {
  console.error('Database setup failed:', error.message);
  process.exitCode = 1;
} finally { await pool.end(); }
