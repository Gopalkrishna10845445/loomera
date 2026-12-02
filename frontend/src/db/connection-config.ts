import type { PoolConfig } from "pg";

export const LOCAL_DEV_DATABASE_URL = "postgresql://postgres@127.0.0.1:5434/loomera";

const LOCAL_HOSTNAMES = new Set([
  "localhost",
  "127.0.0.1",
  "::1",
  "[::1]",
  "0.0.0.0",
]);

export interface DatabaseUrlValidationOptions {
  isProduction: boolean;
  forceSsl?: boolean;
  rejectUnauthorizedEnv?: string;
}

export interface ParsedDatabaseConfig {
  valid: boolean;
  error: string | null;
  host: string | null;
  port: number | null;
  database: string | null;
  sslMode: string | null;
  isCloudDb: boolean;
  isLocalhost: boolean;
  isSupabasePooler: boolean;
  poolConfig: PoolConfig | null;
}

/**
 * Parses and validates DATABASE_URL without logging or returning credentials.
 * - Never allows silent localhost fallback in production.
 * - Rejects malformed URIs, missing required fields, and truncated hostnames (e.g. 'l').
 * - Preserves Supabase Transaction Pooler SSL behavior without weakening explicit verify-* modes.
 */
export function parseAndValidateDatabaseUrl(
  rawEnvUrl: string | undefined | null,
  options: DatabaseUrlValidationOptions
): ParsedDatabaseConfig {
  const trimmed = typeof rawEnvUrl === "string" ? rawEnvUrl.trim() : "";

  if (!trimmed) {
    if (options.isProduction) {
      return {
        valid: false,
        error:
          "DATABASE_URL is not set in production. Configure the Supabase Transaction Pooler URI in Vercel Project Settings.",
        host: null,
        port: null,
        database: null,
        sslMode: null,
        isCloudDb: false,
        isLocalhost: false,
        isSupabasePooler: false,
        poolConfig: null,
      };
    }
    return parseAndValidateDatabaseUrl(LOCAL_DEV_DATABASE_URL, options);
  }

  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return {
      valid: false,
      error:
        "DATABASE_URL contains surrounding quotation marks. Remove quotes in environment settings.",
      host: null,
      port: null,
      database: null,
      sslMode: null,
      isCloudDb: false,
      isLocalhost: false,
      isSupabasePooler: false,
      poolConfig: null,
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      error: "DATABASE_URL is not a valid PostgreSQL connection URI.",
      host: null,
      port: null,
      database: null,
      sslMode: null,
      isCloudDb: false,
      isLocalhost: false,
      isSupabasePooler: false,
      poolConfig: null,
    };
  }

  if (parsed.protocol !== "postgres:" && parsed.protocol !== "postgresql:") {
    return {
      valid: false,
      error: `DATABASE_URL must use postgres:// or postgresql:// protocol (received ${parsed.protocol}).`,
      host: parsed.hostname || null,
      port: null,
      database: null,
      sslMode: null,
      isCloudDb: false,
      isLocalhost: false,
      isSupabasePooler: false,
      poolConfig: null,
    };
  }

  const host = parsed.hostname ? parsed.hostname.toLowerCase() : "";
  const isLocalhost = LOCAL_HOSTNAMES.has(host);
  const database = parsed.pathname.replace(/^\//, "").trim() || null;
  const username = parsed.username ? decodeURIComponent(parsed.username).trim() : "";

  let port: number | null = 5432;
  if (parsed.port) {
    const portNum = Number(parsed.port);
    if (!Number.isInteger(portNum) || portNum < 1 || portNum > 65535) {
      return {
        valid: false,
        error: `DATABASE_URL has an invalid port (${parsed.port}).`,
        host: host || null,
        port: null,
        database,
        sslMode: null,
        isCloudDb: false,
        isLocalhost,
        isSupabasePooler: false,
        poolConfig: null,
      };
    }
    port = portNum;
  }

  if (!host) {
    return {
      valid: false,
      error: "DATABASE_URL is missing a database hostname.",
      host: null,
      port,
      database,
      sslMode: null,
      isCloudDb: false,
      isLocalhost: false,
      isSupabasePooler: false,
      poolConfig: null,
    };
  }

  if (options.isProduction) {
    if (isLocalhost) {
      return {
        valid: false,
        error: "Production DATABASE_URL cannot target localhost or loopback addresses.",
        host,
        port,
        database,
        sslMode: null,
        isCloudDb: false,
        isLocalhost: true,
        isSupabasePooler: false,
        poolConfig: null,
      };
    }

    const looksTruncatedOrUnresolvable = host.length < 2 || (!host.includes(".") && !host.includes(":"));
    if (looksTruncatedOrUnresolvable) {
      return {
        valid: false,
        error: `Production DATABASE_URL hostname "${host}" appears malformed or truncated (expected a resolvable domain such as *.pooler.supabase.com).`,
        host,
        port,
        database,
        sslMode: null,
        isCloudDb: false,
        isLocalhost: false,
        isSupabasePooler: false,
        poolConfig: null,
      };
    }
  }

  if (!username) {
    return {
      valid: false,
      error: "DATABASE_URL is missing a database username.",
      host,
      port,
      database,
      sslMode: null,
      isCloudDb: false,
      isLocalhost,
      isSupabasePooler: false,
      poolConfig: null,
    };
  }

  if (!database) {
    return {
      valid: false,
      error: "DATABASE_URL is missing a target database name.",
      host,
      port,
      database: null,
      sslMode: null,
      isCloudDb: false,
      isLocalhost,
      isSupabasePooler: false,
      poolConfig: null,
    };
  }

  const sslMode = parsed.searchParams.get("sslmode")?.toLowerCase() ?? null;
  const isSupabaseHost =
    host.endsWith(".supabase.co") || host.endsWith(".pooler.supabase.com");
  const isSupabasePooler = host.endsWith(".pooler.supabase.com") && port === 6543;
  const isCloudDb =
    isSupabaseHost ||
    sslMode === "require" ||
    sslMode === "no-verify" ||
    sslMode === "verify-ca" ||
    sslMode === "verify-full" ||
    Boolean(options.forceSsl);

  if (options.isProduction && sslMode === "disable") {
    return {
      valid: false,
      error: "Production DATABASE_URL cannot set sslmode=disable.",
      host,
      port,
      database,
      sslMode,
      isCloudDb,
      isLocalhost,
      isSupabasePooler,
      poolConfig: null,
    };
  }

  // Strip query sslmode only when we supply explicit Pool SSL configuration so pg-connection-string
  // does not overwrite ssl: { rejectUnauthorized: false } with empty ssl: {} (which causes
  // DEPTH_ZERO_SELF_SIGNED_CERT on Supabase pooler proxies).
  // If verify-ca / verify-full is explicitly set, enforce rejectUnauthorized: true.
  const sanitizedUrl = new URL(parsed.toString());
  let sslConfig: PoolConfig["ssl"] | undefined;

  if (sslMode === "verify-full" || sslMode === "verify-ca") {
    sanitizedUrl.searchParams.delete("sslmode");
    sslConfig = { rejectUnauthorized: true };
  } else if (isCloudDb) {
    sanitizedUrl.searchParams.delete("sslmode");
    const strictVerify = options.rejectUnauthorizedEnv === "true";
    sslConfig = { rejectUnauthorized: strictVerify };
  }

  const poolConfig: PoolConfig = {
    connectionString: sanitizedUrl.toString(),
    max: options.isProduction ? 3 : 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
    ...(sslConfig ? { ssl: sslConfig } : {}),
  };

  return {
    valid: true,
    error: null,
    host,
    port,
    database,
    sslMode,
    isCloudDb,
    isLocalhost,
    isSupabasePooler,
    poolConfig,
  };
}
