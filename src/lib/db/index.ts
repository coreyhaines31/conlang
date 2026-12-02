import { Pool } from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from './schema'

const globalForDb = globalThis as unknown as { pgPool?: Pool }

function createPool() {
  const created = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    connectionTimeoutMillis: 10_000,
  })
  // Without a listener, a dropped idle connection is an unhandled 'error' event and kills the process.
  created.on('error', (err) => {
    console.error('[db] idle client error', err.message)
  })
  return created
}

const pool = globalForDb.pgPool ?? createPool()

if (process.env.NODE_ENV !== 'production') globalForDb.pgPool = pool

export const db = drizzle(pool, { schema })
