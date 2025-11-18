import type { Context, Next } from 'hono';
import { verify } from 'hono/jwt';

/**
 * Authentication middleware
 * Validates JWT token from request headers
 */
export const authMiddleware = async (c: Context, next: Next) => {
  // Extract token from headers
  const authHeader = c.req.header('Authorization');

  console.log('[AUTH] Authorization Header:', authHeader ? 'Present' : 'Missing');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.log('[AUTH] FAILED: No Bearer token in Authorization header');
    return c.json({
      success: false,
      message: 'Authentication required. Provide Authorization: Bearer <token> header.',
    }, 401);
  }

  const token = authHeader.substring(7);
  const jwtSecret = (c.env as any).JWT_SECRET || 'your-secret-key-change-in-production';

  console.log('[AUTH] Token received:', token.substring(0, 20) + '...');
  console.log('[AUTH] JWT_SECRET configured:', jwtSecret ? 'Yes' : 'No');

  try {
    // Verify JWT token with our secret
    const payload = await verify(token, jwtSecret);

    console.log('[AUTH] Token verified successfully');
    console.log('[AUTH] Payload:', JSON.stringify(payload, null, 2));

    if (!payload || !payload.sub) {
      console.log('[AUTH] FAILED: Payload missing or no sub field');
      return c.json({
        success: false,
        message: 'Invalid token - missing user ID',
      }, 401);
    }

    // Check expiration
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      console.log('[AUTH] FAILED: Token expired');
      return c.json({
        success: false,
        message: 'Token expired',
      }, 401);
    }

    // Set auth context with userId from token payload
    c.set('auth', {
      type: 'jwt',
      token: token,
      userId: payload.sub as string,
    });

    console.log('[AUTH] SUCCESS: User authenticated:', payload.sub);

    await next();
  } catch (error: any) {
    console.log('[AUTH] FAILED: Error verifying token:', error.message);
    console.log('[AUTH] Error details:', error);
    return c.json({
      success: false,
      message: 'Invalid or expired token: ' + error.message,
    }, 401);
  }
};

/**
 * Optional authentication middleware
 * Allows requests to pass through even without authentication
 * but attaches auth context if available
 */
export const optionalAuthMiddleware = async (c: Context, next: Next) => {
  const authHeader = c.req.header('Authorization');

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    const jwtSecret = (c.env as any).JWT_SECRET || 'your-secret-key-change-in-production';

    try {
      const payload = await verify(token, jwtSecret);

      if (payload && payload.sub) {
        c.set('auth', {
          type: 'jwt',
          token: token,
          userId: payload.sub as string,
        });
      }
    } catch (error) {
      // Silently fail for optional auth
    }
  }

  await next();
};
