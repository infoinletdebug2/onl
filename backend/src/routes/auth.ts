import { Hono } from 'hono';
import { sign, verify } from 'hono/jwt';

const auth = new Hono();

/**
 * Generate JWT token for authenticated user
 */
async function generateToken(user: any, secret: string): Promise<string> {
  const payload = {
    sub: user.id,
    email: user.email,
    name: user.name || user.fullName,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60), // 7 days
  };

  console.log('[TOKEN] Generating token for user:', user.id);
  console.log('[TOKEN] Payload:', JSON.stringify(payload, null, 2));
  console.log('[TOKEN] Secret:', secret ? 'Present' : 'Missing');

  const token = await sign(payload, secret);
  console.log('[TOKEN] Generated token:', token.substring(0, 20) + '...');

  return token;
}

/**
 * POST /auth/register
 * Register a new user using FluxezClient
 */
auth.post('/register', async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name, fullName } = body;

    if (!email || !password) {
      return c.json({
        success: false,
        message: 'Email and password are required',
      }, 400);
    }

    const authClient = c.get('authClient');
    const jwtSecret = (c.env as any).JWT_SECRET || 'your-secret-key-change-in-production';

    // Register user using FluxezClient (anon key) - exactly like Deskive
    const registerData: any = {
      email,
      password,
      name: name || fullName || email.split('@')[0],
    };

    const user = await authClient.auth.register(registerData);

    // Generate our own JWT token for the app
    const token = await generateToken(user, jwtSecret);

    return c.json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name || name || fullName,
        },
        access_token: token,
        token_type: 'Bearer',
      },
    }, 201);
  } catch (error: any) {
    console.error('[REGISTER] Error:', error);

    // Extract error message from FluxezApiError
    const errorMessage = error.details?.message || error.message || 'Registration failed';
    const statusCode = error.status === 409 || error.code === 'HTTP_409' ? 409 : 400;

    return c.json({
      success: false,
      message: errorMessage,
    }, statusCode);
  }
});

/**
 * POST /auth/login
 * Login with email and password using FluxezClient
 */
auth.post('/login', async (c) => {
  try {
    const body = await c.req.json();
    const { email, password } = body;

    console.log('[LOGIN] Login attempt for email:', email);

    if (!email || !password) {
      return c.json({
        success: false,
        message: 'Email and password are required',
      }, 400);
    }

    const authClient = c.get('authClient');
    const jwtSecret = (c.env as any).JWT_SECRET || 'your-secret-key-change-in-production';

    console.log('[LOGIN] JWT_SECRET:', jwtSecret ? 'Present' : 'Missing');

    // Login using FluxezClient (anon key) - exactly like Deskive
    const authToken = await authClient.auth.login({ email, password });

    const user = authToken.user;

    if (!user) {
      throw new Error('Invalid credentials');
    }

    console.log('[LOGIN] User logged in:', user.id);

    // Generate our own JWT token for the app
    const token = await generateToken(user, jwtSecret);

    console.log('[LOGIN] Login successful, returning token');

    return c.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
        access_token: token,
        token_type: 'Bearer',
      },
    });
  } catch (error: any) {
    console.log('[LOGIN] Login error:', error.message);
    console.log('[LOGIN] Error details:', error);

    // Extract error message from FluxezApiError
    const errorMessage = error.details?.message || error.message || 'Invalid email or password';

    return c.json({
      success: false,
      message: errorMessage,
    }, 401);
  }
});

/**
 * GET /auth/me
 * Get current user info
 */
auth.get('/me', async (c) => {
  try {
    // The auth middleware already verified the token and set auth.userId
    const auth = c.get('auth');

    if (!auth || !auth.userId) {
      return c.json({
        success: false,
        message: 'Not authenticated',
      }, 401);
    }

    const db = c.get('db');
    const user = await db.auth.getUserById(auth.userId);

    if (!user) {
      return c.json({
        success: false,
        message: 'User not authenticated',
      }, 401);
    }

    return c.json({
      success: true,
      data: { user },
    });
  } catch (error: any) {
    return c.json({
      success: false,
      message: error.message || 'Failed to get user',
    }, 500);
  }
});

/**
 * POST /auth/logout
 * Logout current user
 */
auth.post('/logout', async (c) => {
  try {
    const authClient = c.get('authClient');
    await authClient.auth.logout();

    return c.json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error: any) {
    return c.json({
      success: false,
      message: error.message || 'Logout failed',
    }, 500);
  }
});

/**
 * POST /auth/refresh-token
 * Refresh access token
 */
auth.post('/refresh-token', async (c) => {
  try {
    const body = await c.req.json();
    const { refreshToken } = body;

    if (!refreshToken) {
      return c.json({
        success: false,
        message: 'Refresh token is required',
      }, 400);
    }

    const authClient = c.get('authClient');
    const authResponse = await authClient.auth.refresh(refreshToken);

    return c.json({
      success: true,
      message: 'Token refreshed successfully',
      data: {
        token: authResponse.token,
        refreshToken: authResponse.refreshToken,
      },
    });
  } catch (error: any) {
    return c.json({
      success: false,
      message: error.message || 'Token refresh failed',
    }, 401);
  }
});

/**
 * POST /auth/forgot-password
 * Send password reset email
 */
auth.post('/forgot-password', async (c) => {
  try {
    const body = await c.req.json();
    const { email, frontendUrl } = body;

    if (!email) {
      return c.json({
        success: false,
        message: 'Email is required',
      }, 400);
    }

    const authClient = c.get('authClient');
    await authClient.auth.requestPasswordReset(email, frontendUrl);

    return c.json({
      success: true,
      message: 'Password reset email sent',
    });
  } catch (error: any) {
    return c.json({
      success: false,
      message: error.message || 'Failed to send reset email',
    }, 500);
  }
});

/**
 * POST /auth/reset-password
 * Reset password with token
 */
auth.post('/reset-password', async (c) => {
  try {
    const body = await c.req.json();
    const { token, newPassword } = body;

    if (!token || !newPassword) {
      return c.json({
        success: false,
        message: 'Token and new password are required',
      }, 400);
    }

    const authClient = c.get('authClient');
    await authClient.auth.resetPassword({ token, newPassword });

    return c.json({
      success: true,
      message: 'Password reset successfully',
    });
  } catch (error: any) {
    return c.json({
      success: false,
      message: error.message || 'Password reset failed',
    }, 400);
  }
});

/**
 * PUT /auth/profile
 * Update current user profile
 */
auth.put('/profile', async (c) => {
  try {
    const authData = c.get('auth');

    if (!authData || !authData.userId) {
      return c.json({
        success: false,
        message: 'Not authenticated',
      }, 401);
    }

    const body = await c.req.json();
    const { name, bio, avatar_url } = body;
    const db = c.get('db');

    // Update user metadata in auth.users
    const updateQuery = `
      UPDATE auth.users
      SET raw_user_meta_data = jsonb_set(
        jsonb_set(
          jsonb_set(
            COALESCE(raw_user_meta_data, '{}'::jsonb),
            '{name}',
            $2::jsonb
          ),
          '{bio}',
          $3::jsonb
        ),
        '{avatar_url}',
        $4::jsonb
      ),
      updated_at = NOW()
      WHERE id = $1
      RETURNING id, email, raw_user_meta_data, created_at, last_sign_in_at
    `;

    const result = await db.query(updateQuery, [
      authData.userId,
      JSON.stringify(name || ''),
      JSON.stringify(bio || ''),
      JSON.stringify(avatar_url || ''),
    ]);

    if (!result?.rows || result.rows.length === 0) {
      return c.json({
        success: false,
        message: 'User not found',
      }, 404);
    }

    return c.json({
      success: true,
      message: 'Profile updated successfully',
      data: { user: result.rows[0] },
    });
  } catch (error: any) {
    console.error('Failed to update profile:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to update profile',
    }, 500);
  }
});

export default auth;
