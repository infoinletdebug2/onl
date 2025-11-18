import { Hono } from 'hono';
import { z } from 'zod';
import { authMiddleware } from '../middleware/auth-middleware';
import { randomUUID } from 'crypto';

const app = new Hono();

/**
 * lessons routes
 * Generated from catalog-based blueprint
 */

// Apply authentication middleware to all routes
app.use('/*', authMiddleware);

// ===========================
// Get Lesson By ID
// ===========================
app.get('/:lessonId', async (c) => {
  try {
    const db = c.get('db');
    const auth = c.get('auth');
    const userId = auth?.userId;

    if (!userId) {
      return c.json({ success: false, message: 'Unauthorized' }, 401);
    }

    // Multi-step operation - implement based on your business logic
    // Steps: ["query"]

    return c.json({
      success: true,
      data: [],
      message: 'Operation completed successfully'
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
// Update lesson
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

    // Sanitize JSON field: attachments
    if (body.attachments === '' || body.attachments === undefined) {
      body.attachments = null;
    }
    // Apply default value for: type
    if (body.type === undefined) {
      body.type = 'video';
    }
    // Apply default value for: is_preview
    if (body.is_preview === undefined) {
      body.is_preview = false;
    }

    const result = await db.update('lessons', {
      ...body,
      updated_at: new Date().toISOString(),
    }, { id });

    return c.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Failed to update lesson:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to update lesson',
    }, 500);
  }
});
// ===========================
// List lessons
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

    const result = await db.findMany('lessons', search ? { /* Add search logic */ } : {}, {
      limit,
      offset: (page - 1) * limit,
    });

    const transformedData = result || [];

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
    console.error('Failed to fetch lessons:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to fetch lessons',
    }, 500);
  }
});
// ===========================
// Get single lesson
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

    const result = await db.findOne('lessons', { id });

    if (!result) {
      return c.json({ success: false, message: 'lesson not found' }, 404);
    }

    const transformedResult = result || null;

    return c.json({ success: true, data: transformedResult || result });
  } catch (error: any) {
    console.error('Failed to fetch lesson:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to fetch lesson',
    }, 500);
  }
});
// ===========================
// Create lesson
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

    // Sanitize JSON field: attachments
    if (body.attachments === '' || body.attachments === undefined) {
      body.attachments = null;
    }
    // Apply default value for: type
    if (body.type === undefined) {
      body.type = 'video';
    }
    // Apply default value for: is_preview
    if (body.is_preview === undefined) {
      body.is_preview = false;
    }

    const result = await db.insert('lessons', {
      id: randomUUID(),
      ...body,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    return c.json({ success: true, data: result }, 201);
  } catch (error: any) {
    console.error('Failed to create lesson:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to create lesson',
    }, 500);
  }
});
// ===========================
// Update lesson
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

    // Sanitize JSON field: attachments
    if (body.attachments === '' || body.attachments === undefined) {
      body.attachments = null;
    }
    // Apply default value for: type
    if (body.type === undefined) {
      body.type = 'video';
    }
    // Apply default value for: is_preview
    if (body.is_preview === undefined) {
      body.is_preview = false;
    }

    const result = await db.update('lessons', {
      ...body,
      updated_at: new Date().toISOString(),
    }, { id });

    return c.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Failed to update lesson:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to update lesson',
    }, 500);
  }
});
// ===========================
// Delete lesson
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

    await db.delete('lessons', { id });

    return c.json({ success: true, message: 'lesson deleted successfully' });
  } catch (error: any) {
    console.error('Failed to delete lesson:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to delete lesson',
    }, 500);
  }
});

export default app;
