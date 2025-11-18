import { Hono } from 'hono';
import { authMiddleware } from '../middleware/auth-middleware';
import authRoutes from './auth';
import coursesRoutes from './courses';
import categoriesRoutes from './categories';
import course_modulesRoutes from './course_modules';
import lessonsRoutes from './lessons';
import enrollmentsRoutes from './enrollments';
import lesson_progressRoutes from './lesson_progress';
import quizzesRoutes from './quizzes';
import quiz_attemptsRoutes from './quiz_attempts';

const app = new Hono();

/**
 * onl
 * Generated from catalog-based blueprint
 */

// Mount all routes
  app.route('/auth', authRoutes);
  app.route('/courses', coursesRoutes);
  app.route('/categories', categoriesRoutes);
  app.route('/course_modules', course_modulesRoutes);
  app.route('/lessons', lessonsRoutes);
  app.route('/enrollments', enrollmentsRoutes);
  app.route('/lesson_progress', lesson_progressRoutes);
  app.route('/quizzes', quizzesRoutes);
  app.route('/quiz_attempts', quiz_attemptsRoutes);

// Profile route (returns current user)
app.get('/profile', authMiddleware, async (c) => {
  try {
    const auth = c.get('auth');
    const db = c.get('db');

    if (!auth || !auth.userId) {
      return c.json({
        success: false,
        message: 'Not authenticated',
      }, 401);
    }

    const user = await db.auth.getUserById(auth.userId);

    if (!user) {
      return c.json({
        success: false,
        message: 'User not found',
      }, 404);
    }

    return c.json({
      success: true,
      data: { user },
    });
  } catch (error: any) {
    return c.json({
      success: false,
      message: error.message || 'Failed to get profile',
    }, 500);
  }
});

// Health check
app.get('/health', (c) => {
  return c.json({
    success: true,
    app: 'onl',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

export default app;
