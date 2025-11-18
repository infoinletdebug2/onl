import { Hono } from 'hono';
import { z } from 'zod';
import { authMiddleware } from '../middleware/auth-middleware';
import { randomUUID } from 'crypto';

const app = new Hono();

/**
 * courses routes
 * Generated from catalog-based blueprint
 */

// Apply authentication middleware to all routes
app.use('/*', authMiddleware);

// ===========================
// List courses
// ===========================
app.get('/', async (c) => {
  try {
    const db = c.get('db');
    const auth = c.get('auth');
    const userId = auth?.userId;

    if (!userId) {
      return c.json({ success: false, message: 'Unauthorized' }, 401);
    }

    // Query params
    const page = parseInt(c.req.query('page') || '1');
    const limit = parseInt(c.req.query('limit') || '10');
    const search = c.req.query('search') || '';

    const result = await db.findMany('courses', search ? { /* Add search logic */ } : {}, {
      limit,
      offset: (page - 1) * limit,
    });

    // Transform data for frontend compatibility
    let transformedData = result || [];

    // Get unique user IDs
    const userIds = [...new Set(transformedData.map((item: any) => item.instructor_id).filter(Boolean))];

    // Fetch user data for all records
    let usersMap: Record<string, any> = {};
    if (userIds.length > 0) {
      try {
        const usersResult = await db.query(
          `SELECT id, email, raw_user_meta_data FROM auth.users WHERE id = ANY($1)`,
          [userIds]
        );
        usersMap = (usersResult?.rows || []).reduce((acc: any, user: any) => {
          const meta = user.raw_user_meta_data || {};
          acc[user.id] = {
            id: user.id,
            email: user.email,
            name: meta.name || meta.full_name || user.email.split('@')[0],
            avatar: meta.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(meta.name || 'User')}&background=0D8ABC&color=fff`,
            role: meta.role || 'User',
            bio: meta.bio || ''
          };
          return acc;
        }, {});
      } catch (err) {
        console.error('Failed to fetch users:', err);
      }
    }

    // Transform each record
    transformedData = transformedData.map((item: any) => {
      const author = usersMap[item.instructor_id] || {
        id: item.instructor_id,
        name: 'Unknown Author',
        avatar: 'https://ui-avatars.com/api/?name=Unknown&background=888&color=fff',
        role: 'User',
        bio: ''
      };

      // Calculate read time from content length
      const wordCount = (item.content || item.body || '').split(/\s+/).length;
      const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

      // Format date
      const date = item.created_at ? new Date(item.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }) : '';

      return {
        ...item,
        // Add author object
        author,
        // Transform field names for frontend (support both naming conventions)
        thumbnail: item.featured_image || item.image || item.thumbnail || item.cover_image || '',
        featured_image: item.featured_image || item.image || item.thumbnail || '',
        date,
        readTime,
        // Ensure these exist
        excerpt: item.excerpt || item.summary || (item.content || '').substring(0, 150) + '...',
        categoryColor: item.category_color || 'bg-blue-500',
        featured: item.featured || item.is_featured || false,
        tags: Array.isArray(item.tags) ? item.tags : (typeof item.tags === 'string' ? JSON.parse(item.tags || '[]') : []),
        // Keep original view_count as views too
        views: item.view_count || item.views || 0,
        view_count: item.view_count || item.views || 0,
      };
    });

    return c.json({
      success: true,
      data: transformedData || result || [],
      pagination: {
        page,
        limit,
        total: result?.length || 0,
      },
    });
  } catch (error: any) {
    console.error('Failed to fetch courses:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to fetch courses',
    }, 500);
  }
});
// ===========================
// Get Featured Courses
// ===========================
app.get('/featured', async (c) => {
  try {
    const db = c.get('db');
    const auth = c.get('auth');
    const userId = auth?.userId;

    if (!userId) {
      return c.json({ success: false, message: 'Unauthorized' }, 401);
    }

    // Query params
    const page = parseInt(c.req.query('page') || '1');
    const limit = parseInt(c.req.query('limit') || '10');

    const result = await db.findMany('courses', {}, {
      limit,
      offset: (page - 1) * limit,
    });

    return c.json({
      success: true,
      data: result || [],
      pagination: {
        page,
        limit,
        total: result?.length || 0,
      },
    });
  } catch (error: any) {
    console.error('Operation failed:', error);
    return c.json({
      success: false,
      message: error.message || 'Operation failed',
    }, 500);
  }
});
// ===========================
// Get All Courses Admin
// ===========================
app.get('/api/v1/admin/courses', async (c) => {
  try {
    const db = c.get('db');
    const auth = c.get('auth');
    const userId = auth?.userId;

    if (!userId) {
      return c.json({ success: false, message: 'Unauthorized' }, 401);
    }

    // Query params
    const page = parseInt(c.req.query('page') || '1');
    const limit = parseInt(c.req.query('limit') || '10');

    const result = await db.findMany('courses', {}, {
      limit,
      offset: (page - 1) * limit,
    });

    return c.json({
      success: true,
      data: result || [],
      pagination: {
        page,
        limit,
        total: result?.length || 0,
      },
    });
  } catch (error: any) {
    console.error('Operation failed:', error);
    return c.json({
      success: false,
      message: error.message || 'Operation failed',
    }, 500);
  }
});
// ===========================
// Get single course
// ===========================
app.get('/:id', async (c) => {
  try {
    const db = c.get('db');
    const auth = c.get('auth');
    const userId = auth?.userId;
    const id = c.req.param('id');

    if (!userId) {
      return c.json({ success: false, message: 'Unauthorized' }, 401);
    }

    const result = await db.findOne('courses', {
      id,
      instructor_id: userId, // Security: user can only access their own records
    });

    if (!result) {
      return c.json({ success: false, message: 'course not found' }, 404);
    }

    // Transform single record for frontend compatibility
    let transformedResult = result || null;

    // Fetch author data if user field exists
    if (result && result.instructor_id) {
      try {
        const userResult = await db.query(
          `SELECT id, email, raw_user_meta_data FROM auth.users WHERE id = $1`,
          [result.instructor_id]
        );

        if (userResult?.rows && userResult.rows.length > 0) {
          const user = userResult.rows[0];
          const meta = user.raw_user_meta_data || {};

          const author = {
            id: user.id,
            email: user.email,
            name: meta.name || meta.full_name || user.email.split('@')[0],
            avatar: meta.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(meta.name || 'User')}&background=0D8ABC&color=fff`,
            role: meta.role || 'User',
            bio: meta.bio || ''
          };

          // Calculate read time from content length
          const wordCount = (result.content || result.body || '').split(/\s+/).length;
          const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

          // Format date
          const date = result.created_at ? new Date(result.created_at).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          }) : '';

          transformedResult = {
            ...result,
            author,
            thumbnail: result.featured_image || result.image || result.thumbnail || '',
            featured_image: result.featured_image || result.image || '',
            date,
            readTime,
            excerpt: result.excerpt || result.summary || (result.content || '').substring(0, 150) + '...',
            categoryColor: result.category_color || 'bg-blue-500',
            featured: result.featured || result.is_featured || false,
            tags: Array.isArray(result.tags) ? result.tags : (typeof result.tags === 'string' ? JSON.parse(result.tags || '[]') : []),
            views: result.view_count || result.views || 0,
            view_count: result.view_count || result.views || 0,
          };
        }
      } catch (err) {
        console.error('Failed to fetch author:', err);
        transformedResult = result;
      }
    }

    return c.json({ success: true, data: transformedResult || result });
  } catch (error: any) {
    console.error('Failed to fetch course:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to fetch course',
    }, 500);
  }
});
// ===========================
// Delete course
// ===========================
app.delete('/:id', async (c) => {
  try {
    const db = c.get('db');
    const auth = c.get('auth');
    const userId = auth?.userId;
    const id = c.req.param('id');

    if (!userId) {
      return c.json({ success: false, message: 'Unauthorized' }, 401);
    }

    await db.delete('courses', {
      id,
      instructor_id: userId, // Security: user can only delete their own records
    });

    return c.json({ success: true, message: 'course deleted successfully' });
  } catch (error: any) {
    console.error('Failed to delete course:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to delete course',
    }, 500);
  }
});
// ===========================
// Create course
// ===========================
app.post('/', async (c) => {
  try {
    const db = c.get('db');
    const auth = c.get('auth');
    const userId = auth?.userId;

    if (!userId) {
      return c.json({ success: false, message: 'Unauthorized' }, 401);
    }

    let body: any = {};
    const contentType = c.req.header('content-type') || '';

    // Handle multipart form data (file uploads)
    if (contentType.includes('multipart/form-data')) {
      const formData = await c.req.formData();
      const uploadedFiles: string[] = [];

      // Process form data
      for (const [key, value] of formData.entries()) {
        if (typeof value === 'object' && value !== null && 'name' in value && 'size' in value && key === 'files') {
          // Handle file upload
          const file = value as File;
          const timestamp = Date.now();
          const randomId = Math.random().toString(36).substring(7);
          const extension = file.name.split('.').pop() || 'bin';
          const fileName = `${timestamp}-${randomId}.${extension}`;

          // Read file as ArrayBuffer and save
          const arrayBuffer = await file.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);

          // Create uploads directory if it doesn't exist
          const fs = require('fs');
          const path = require('path');
          const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
          if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir, { recursive: true });
          }

          // Save file
          const filePath = path.join(uploadsDir, fileName);
          fs.writeFileSync(filePath, buffer);

          // Store the URL
          const fileUrl = `/uploads/${fileName}`;
          uploadedFiles.push(fileUrl);
        } else if (typeof value === 'string') {
          // Try to parse JSON strings (for arrays, objects)
          try {
            if (key === 'tags' || key === 'category' || key === 'poll') {
              body[key] = JSON.parse(value);
            } else {
              body[key] = value;
            }
          } catch {
            body[key] = value;
          }
        }
      }

      // Set the first uploaded file as featured_image if field exists
      if (uploadedFiles.length > 0) {
        body.featured_image = uploadedFiles[0];
        body.uploaded_files = uploadedFiles;
      }
    } else {
      // Handle JSON body
      body = await c.req.json();
    }

    // Apply default value for: level
    if (body.level === undefined) {
      body.level = 'beginner';
    }
    // Apply default value for: price
    if (body.price === undefined) {
      body.price = 0;
    }
    // Apply default value for: language
    if (body.language === undefined) {
      body.language = 'en';
    }
    // Apply default value for: is_published
    if (body.is_published === undefined) {
      body.is_published = false;
    }
    // Apply default value for: enrollment_count
    if (body.enrollment_count === undefined) {
      body.enrollment_count = 0;
    }

    const result = await db.insert('courses', {
      id: randomUUID(),
      ...body,
      instructor_id: userId, // Auto-assign to current user
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    return c.json({ success: true, data: result }, 201);
  } catch (error: any) {
    console.error('Failed to create course:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to create course',
    }, 500);
  }
});
// ===========================
// Get single course
// ===========================
app.get('/:id', async (c) => {
  try {
    const db = c.get('db');
    const auth = c.get('auth');
    const userId = auth?.userId;
    const id = c.req.param('id');

    if (!userId) {
      return c.json({ success: false, message: 'Unauthorized' }, 401);
    }

    const result = await db.findOne('courses', {
      id,
      instructor_id: userId, // Security: user can only access their own records
    });

    if (!result) {
      return c.json({ success: false, message: 'course not found' }, 404);
    }

    // Transform single record for frontend compatibility
    let transformedResult = result || null;

    // Fetch author data if user field exists
    if (result && result.instructor_id) {
      try {
        const userResult = await db.query(
          `SELECT id, email, raw_user_meta_data FROM auth.users WHERE id = $1`,
          [result.instructor_id]
        );

        if (userResult?.rows && userResult.rows.length > 0) {
          const user = userResult.rows[0];
          const meta = user.raw_user_meta_data || {};

          const author = {
            id: user.id,
            email: user.email,
            name: meta.name || meta.full_name || user.email.split('@')[0],
            avatar: meta.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(meta.name || 'User')}&background=0D8ABC&color=fff`,
            role: meta.role || 'User',
            bio: meta.bio || ''
          };

          // Calculate read time from content length
          const wordCount = (result.content || result.body || '').split(/\s+/).length;
          const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

          // Format date
          const date = result.created_at ? new Date(result.created_at).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          }) : '';

          transformedResult = {
            ...result,
            author,
            thumbnail: result.featured_image || result.image || result.thumbnail || '',
            featured_image: result.featured_image || result.image || '',
            date,
            readTime,
            excerpt: result.excerpt || result.summary || (result.content || '').substring(0, 150) + '...',
            categoryColor: result.category_color || 'bg-blue-500',
            featured: result.featured || result.is_featured || false,
            tags: Array.isArray(result.tags) ? result.tags : (typeof result.tags === 'string' ? JSON.parse(result.tags || '[]') : []),
            views: result.view_count || result.views || 0,
            view_count: result.view_count || result.views || 0,
          };
        }
      } catch (err) {
        console.error('Failed to fetch author:', err);
        transformedResult = result;
      }
    }

    return c.json({ success: true, data: transformedResult || result });
  } catch (error: any) {
    console.error('Failed to fetch course:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to fetch course',
    }, 500);
  }
});
// ===========================
// Update course
// ===========================
app.patch('/:id', async (c) => {
  try {
    const db = c.get('db');
    const auth = c.get('auth');
    const userId = auth?.userId;
    const id = c.req.param('id');

    if (!userId) {
      return c.json({ success: false, message: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();

    // Apply default value for: level
    if (body.level === undefined) {
      body.level = 'beginner';
    }
    // Apply default value for: price
    if (body.price === undefined) {
      body.price = 0;
    }
    // Apply default value for: language
    if (body.language === undefined) {
      body.language = 'en';
    }
    // Apply default value for: is_published
    if (body.is_published === undefined) {
      body.is_published = false;
    }
    // Apply default value for: enrollment_count
    if (body.enrollment_count === undefined) {
      body.enrollment_count = 0;
    }

    const result = await db.update('courses', {
      ...body,
      updated_at: new Date().toISOString(),
    }, {
      id,
      instructor_id: userId, // Security: user can only update their own records
    });

    return c.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Failed to update course:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to update course',
    }, 500);
  }
});

export default app;
