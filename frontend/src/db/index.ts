import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import { parseAndValidateDatabaseUrl } from "./connection-config";

const isProduction = process.env.NODE_ENV === "production";

const dbConfigResult = parseAndValidateDatabaseUrl(process.env.DATABASE_URL, {
  isProduction,
  forceSsl: process.env.DATABASE_SSL === "true",
  rejectUnauthorizedEnv: process.env.DATABASE_SSL_REJECT_UNAUTHORIZED,
});

if (!dbConfigResult.valid) {
  console.error("[LOOMERA DB] Invalid database configuration:", {
    environment: process.env.NODE_ENV || "development",
    message: dbConfigResult.error,
    host: dbConfigResult.host,
    port: dbConfigResult.port,
    database: dbConfigResult.database,
  });
}

// Reuse pool across warm serverless functions and Next.js hot reloads
declare global {
  var __dbPool: Pool | undefined;
}

function createGuardedUnconfiguredPool(reason: string): Pool {
  const guarded = new Pool({ max: 1 });
  const fail = () => new Error(`[LOOMERA DB] ${reason}`);

  guarded.query = ((...args: unknown[]) => {
    const maybeCallback = args[args.length - 1];
    const err = fail();
    if (typeof maybeCallback === "function") {
      (maybeCallback as (error: Error) => void)(err);
      return undefined as never;
    }
    return Promise.reject(err) as never;
  }) as Pool["query"];

  guarded.connect = ((...args: unknown[]) => {
    const maybeCallback = args[args.length - 1];
    const err = fail();
    if (typeof maybeCallback === "function") {
      (maybeCallback as (error: Error) => void)(err);
      return undefined as never;
    }
    return Promise.reject(err) as never;
  }) as Pool["connect"];

  return guarded;
}

if (!globalThis.__dbPool) {
  if (dbConfigResult.valid && dbConfigResult.poolConfig) {
    const initializedPool = new Pool(dbConfigResult.poolConfig);
    initializedPool.on("error", (err) => {
      console.error("[LOOMERA DB] Unexpected idle client error:", {
        message: err.message,
      });
    });
    globalThis.__dbPool = initializedPool;
  } else {
    globalThis.__dbPool = createGuardedUnconfiguredPool(
      dbConfigResult.error || "Database connection is not configured."
    );
  }
}

const pool: Pool = globalThis.__dbPool;

export const db: NodePgDatabase<typeof schema> = drizzle(pool, { schema });
export { pool, schema, dbConfigResult };
