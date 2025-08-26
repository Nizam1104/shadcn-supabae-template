// lib/db.ts
import { Pool } from 'pg';

declare global {
  // This prevents TypeScript from complaining about global objects
  // and allows reusing the pool in hot-reload/serverless warm starts
  // eslint-disable-next-line no-var
  var pgPool: Pool | undefined;
}

const pool =
  global.pgPool ||
  new Pool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: { rejectUnauthorized: false }, // Supabase usually requires SSL
  });

if (process.env.NODE_ENV !== 'production') {
  global.pgPool = pool; // cache in dev to avoid too many connections
}

export default pool;
