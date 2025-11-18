import { FluxezClient } from '@fluxez/node-sdk';
import type { Context, Next } from 'hono';

/**
 * Extended interface for FluxezClient with query support
 */
interface IFluxezClientWrapper {
  auth: any;
  storage: any;
  tenantAuth: any;
  findOne: (table: string, where: any) => Promise<any>;
  findMany: (table: string, where?: any, options?: any) => Promise<any>;
  create: (table: string, data: any) => Promise<any>;
  update: (table: string, where: any, data: any) => Promise<any>;
  delete: (table: string, where: any) => Promise<any>;
  query: (sql: string, params?: any[]) => Promise<any>;
}

/**
 * Wrapper to add query methods to FluxezClient
 */
class FluxezClientWrapper implements IFluxezClientWrapper {
  private client: FluxezClient;
  auth: any;
  storage: any;
  tenantAuth: any;

  constructor(client: FluxezClient) {
    this.client = client;
    this.auth = client.auth;
    this.storage = client.storage;
    this.tenantAuth = client.tenantAuth;
  }

  // Proxy methods that exist on FluxezClient
  findOne = async (table: string, where: any) => {
    return (this.client as any).findOne?.(table, where);
  };

  findMany = async (table: string, where?: any, options?: any) => {
    return (this.client as any).findMany?.(table, where, options);
  };

  create = async (table: string, data: any) => {
    return (this.client as any).create?.(table, data);
  };

  update = async (table: string, where: any, data: any) => {
    return (this.client as any).update?.(table, where, data);
  };

  delete = async (table: string, where: any) => {
    return (this.client as any).delete?.(table, where);
  };

  // Add query wrapper for raw SQL operations via platform API
  query = async (sql: string, params: any[] = []) => {
    try {
      // Call platform's query endpoint
      const response = await (this.client as any).httpClient.post('/query', {
        sql,
        params,
      });
      return response;
    } catch (error) {
      console.error('[DB] Query error:', error);
      throw error;
    }
  };
}

/**
 * Database middleware
 * Injects FluxezClient instances into context for all routes
 * - db: Service role client for data operations (full access)
 * - authClient: Anon client for authentication operations (register/login)
 */
export const dbMiddleware = async (c: Context, next: Next) => {
  // Get API keys from environment
  const serviceKey = (c.env as any).FLUXEZ_API_KEY;
  const anonKey = (c.env as any).FLUXEZ_ANON_KEY;

  if (!serviceKey) {
    console.error('FLUXEZ_API_KEY environment variable is not set');
    return c.json({
      success: false,
      message: 'Database configuration error - missing service key',
    }, 500);
  }

  if (!anonKey) {
    console.error('FLUXEZ_ANON_KEY environment variable is not set');
    return c.json({
      success: false,
      message: 'Database configuration error - missing anon key',
    }, 500);
  }

  // Create Fluxez client instances
  const serviceClient = new FluxezClient(serviceKey); // For data operations
  const anonClient = new FluxezClient(anonKey);       // For auth operations

  // Wrap with query support
  const wrappedServiceClient: IFluxezClientWrapper = new FluxezClientWrapper(serviceClient);

  // Inject both clients into context
  c.set('db', wrappedServiceClient);    // Service role for data
  c.set('authClient', anonClient);      // Anon key for auth

  await next();
};
