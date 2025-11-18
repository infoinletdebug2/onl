import type { Context } from 'hono';

/**
 * Global error handler
 * Catches all errors and returns consistent error responses
 */
export const errorHandler = (error: Error, c: Context) => {
  console.error('Error:', error);

  const isDev = c.env?.ENVIRONMENT === 'development';

  return c.json({
    success: false,
    message: error.message || 'Internal server error',
    ...(isDev && { stack: error.stack }),
  }, 500);
};
