/**
 * Environment bindings for Cloudflare Workers
 * This file provides TypeScript types for environment variables and bindings
 */

// Extend the Hono Context with your environment bindings
declare module 'hono' {
  interface ContextVariableMap {
    db: any;          // Wrapped FluxezClient with query support
    authClient: import('@fluxez/node-sdk').FluxezClient;  // Anon client for auth operations
    auth?: {
      type: 'apikey' | 'jwt';
      apiKey?: string;
      token?: string;
      userId?: string;
    };
  }
}

// Environment bindings available in Workers
export interface Env {
  // Fluxez service role key - for data operations (required)
  FLUXEZ_API_KEY: string;

  // Fluxez anon key - for authentication operations (required)
  FLUXEZ_ANON_KEY: string;

  // Optional KV Namespaces
  // MY_KV?: KVNamespace;

  // Optional D1 Databases
  // DB?: D1Database;

  // Optional R2 Buckets
  // MY_BUCKET?: R2Bucket;

  // Optional Durable Objects
  // MY_DURABLE_OBJECT?: DurableObjectNamespace;

  // Optional Service Bindings
  // MY_SERVICE?: Fetcher;
}
