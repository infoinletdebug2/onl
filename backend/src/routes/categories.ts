import { Hono } from 'hono';
import { z } from 'zod';
import { authMiddleware } from '../middleware/auth-middleware';
import { randomUUID } from 'crypto';

const app = new Hono();

/**
 * categories routes
 * Generated from catalog-based blueprint
 */

// Apply authentication middleware to all routes
app.use('/*', authMiddleware);

// ===========================
// List categories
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

    const result = await db.findMany('categories', search ? { /* Add search logic */ } : {}, {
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
    console.error('Failed to fetch categories:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to fetch categories',
    }, 500);
  }
});
// ===========================
// Get single category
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

    const result = await db.findOne('categories', { id });

    if (!result) {
      return c.json({ success: false, message: 'category not found' }, 404);
    }

    const transformedResult = result || null;

    return c.json({ success: true, data: transformedResult || result });
  } catch (error: any) {
    console.error('Failed to fetch category:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to fetch category',
    }, 500);
  }
});
// ===========================
// Create category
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

    // Apply default value for: display_order
    if (body.display_order === undefined) {
      body.display_order = 0;
    }

    const result = await db.insert('categories', {
      id: randomUUID(),
      ...body,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    return c.json({ success: true, data: result }, 201);
  } catch (error: any) {
    console.error('Failed to create category:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to create category',
    }, 500);
  }
});
// ===========================
// Update category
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

    // Apply default value for: display_order
    if (body.display_order === undefined) {
      body.display_order = 0;
    }

    const result = await db.update('categories', {
      ...body,
      updated_at: new Date().toISOString(),
    }, { id });

    return c.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Failed to update category:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to update category',
    }, 500);
  }
});
// ===========================
// Delete category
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

    await db.delete('categories', { id });

    return c.json({ success: true, message: 'category deleted successfully' });
  } catch (error: any) {
    console.error('Failed to delete category:', error);
    return c.json({
      success: false,
      message: error.message || 'Failed to delete category',
    }, 500);
  }
});

export default app;
