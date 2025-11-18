import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { prettyJSON } from 'hono/pretty-json';
import { apiReference } from '@scalar/hono-api-reference';
import routes from './routes/index';
import { dbMiddleware } from './middleware/db-middleware';
import { errorHandler } from './middleware/error-handler';

// Define environment bindings for TypeScript
type Bindings = {
  FLUXEZ_API_KEY: string;
  FLUXEZ_ANON_KEY: string;
};

const app = new Hono<{ Bindings: Bindings }>();

// Global middleware
app.use('*', logger());
app.use('*', prettyJSON());
app.use('*', cors({
  origin: '*',
  credentials: true,
  allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization', 'x-api-key'],
}));

// Error handling middleware
app.onError(errorHandler);

// Database middleware - injects FluxezClient into context
app.use('*', dbMiddleware);

// Health check (root level)
app.get('/health', (c) => {
  const baseUrl = new URL(c.req.url).origin;

  // Log server info on health check (useful for wrangler dev)
  console.log('\n🚀 onl API');
  console.log('📚 Docs: ' + baseUrl + '/docs');
  console.log('🔧 API: ' + baseUrl + '/api/v1\n');

  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'onl',
    documentation: baseUrl + '/docs',
    apiBase: baseUrl + '/api/v1',
  });
});

// Mount all API routes under /api/v1
app.route('/api/v1', routes);

// API Documentation - Swagger-like UI at /docs
app.get('/docs', apiReference({
  theme: 'purple',
  spec: {
    url: '/openapi.json',
  },
  authentication: {
    preferredSecurityScheme: 'bearerAuth',
    apiKey: {
      token: '',
    },
  },
  defaultHttpClient: {
    targetKey: 'js',
    clientKey: 'fetch',
  },
}));

// OpenAPI spec endpoint
app.get('/openapi.json', (c) => {
  const spec = {
  "openapi": "3.0.0",
  "info": {
    "title": "onl",
    "version": "1.0.0",
    "description": "Generated Hono.js API for onl"
  },
  "servers": [
    {
      "url": "http://localhost:4000",
      "description": "Local development server"
    }
  ],
  "components": {
    "securitySchemes": {
      "apiKey": {
        "type": "apiKey",
        "in": "header",
        "name": "x-api-key",
        "description": "API key from Fluxez (anon_ or service_ prefix)"
      },
      "bearerAuth": {
        "type": "http",
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "description": "JWT token from authentication"
      }
    }
  },
  "paths": {
    "/api/v1/auth/register": {
      "post": {
        "summary": "Register a new user",
        "tags": [
          "Authentication"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "email",
                  "password"
                ],
                "properties": {
                  "email": {
                    "type": "string",
                    "format": "email",
                    "example": "user@example.com"
                  },
                  "password": {
                    "type": "string",
                    "minLength": 6,
                    "example": "password123"
                  },
                  "name": {
                    "type": "string",
                    "example": "John Doe"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "User registered successfully"
          },
          "400": {
            "description": "Bad request - invalid input"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/auth/login": {
      "post": {
        "summary": "Login with email and password",
        "tags": [
          "Authentication"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "email",
                  "password"
                ],
                "properties": {
                  "email": {
                    "type": "string",
                    "format": "email",
                    "example": "user@example.com"
                  },
                  "password": {
                    "type": "string",
                    "example": "password123"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Login successful"
          },
          "401": {
            "description": "Unauthorized - invalid credentials"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/auth/me": {
      "get": {
        "summary": "Get current user profile",
        "tags": [
          "Authentication"
        ],
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "User profile retrieved successfully"
          },
          "401": {
            "description": "Unauthorized - no token provided"
          }
        }
      }
    },
    "/api/v1/courses": {
      "get": {
        "summary": "List all courses",
        "tags": [
          "Courses"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 1
            }
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 10
            }
          },
          {
            "name": "search",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "List of courses retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "post": {
        "summary": "Create a new course",
        "tags": [
          "Courses"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "title": {
                    "type": "string",
                    "example": "example text"
                  },
                  "description": {
                    "type": "string",
                    "example": "longer example text"
                  },
                  "slug": {
                    "type": "string",
                    "example": "example text"
                  },
                  "instructor_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "category_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "level": {
                    "type": "string",
                    "example": "example text"
                  },
                  "price": {
                    "type": "string",
                    "example": "example"
                  },
                  "thumbnail_url": {
                    "type": "string",
                    "example": "example text"
                  },
                  "preview_video_url": {
                    "type": "string",
                    "example": "example text"
                  },
                  "duration_minutes": {
                    "type": "integer",
                    "example": 123
                  },
                  "language": {
                    "type": "string",
                    "example": "example text"
                  },
                  "is_published": {
                    "type": "boolean",
                    "example": true
                  },
                  "enrollment_count": {
                    "type": "integer",
                    "example": 123
                  },
                  "rating": {
                    "type": "string",
                    "example": "example"
                  },
                  "published_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  }
                },
                "required": [
                  "title",
                  "slug",
                  "instructor_id",
                  "level",
                  "price",
                  "language",
                  "is_published",
                  "enrollment_count"
                ]
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "course created successfully"
          },
          "400": {
            "description": "Bad request - invalid input"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/courses/{id}": {
      "get": {
        "summary": "Get a single course by ID",
        "tags": [
          "Courses"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "course retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "course not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "patch": {
        "summary": "Update a course",
        "tags": [
          "Courses"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "title": {
                    "type": "string",
                    "example": "example text"
                  },
                  "description": {
                    "type": "string",
                    "example": "longer example text"
                  },
                  "slug": {
                    "type": "string",
                    "example": "example text"
                  },
                  "instructor_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "category_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "level": {
                    "type": "string",
                    "example": "example text"
                  },
                  "price": {
                    "type": "string",
                    "example": "example"
                  },
                  "thumbnail_url": {
                    "type": "string",
                    "example": "example text"
                  },
                  "preview_video_url": {
                    "type": "string",
                    "example": "example text"
                  },
                  "duration_minutes": {
                    "type": "integer",
                    "example": 123
                  },
                  "language": {
                    "type": "string",
                    "example": "example text"
                  },
                  "is_published": {
                    "type": "boolean",
                    "example": true
                  },
                  "enrollment_count": {
                    "type": "integer",
                    "example": 123
                  },
                  "rating": {
                    "type": "string",
                    "example": "example"
                  },
                  "published_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "course updated successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "course not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "delete": {
        "summary": "Delete a course",
        "tags": [
          "Courses"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "course deleted successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "course not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/categories": {
      "get": {
        "summary": "List all categories",
        "tags": [
          "Categories"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 1
            }
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 10
            }
          },
          {
            "name": "search",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "List of categories retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "post": {
        "summary": "Create a new category",
        "tags": [
          "Categories"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "name": {
                    "type": "string",
                    "example": "John Doe"
                  },
                  "slug": {
                    "type": "string",
                    "example": "example text"
                  },
                  "description": {
                    "type": "string",
                    "example": "longer example text"
                  },
                  "icon": {
                    "type": "string",
                    "example": "example text"
                  },
                  "parent_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "display_order": {
                    "type": "integer",
                    "example": 123
                  }
                },
                "required": [
                  "name",
                  "slug",
                  "display_order"
                ]
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "category created successfully"
          },
          "400": {
            "description": "Bad request - invalid input"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/categories/{id}": {
      "get": {
        "summary": "Get a single category by ID",
        "tags": [
          "Categories"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "category retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "category not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "patch": {
        "summary": "Update a category",
        "tags": [
          "Categories"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "name": {
                    "type": "string",
                    "example": "John Doe"
                  },
                  "slug": {
                    "type": "string",
                    "example": "example text"
                  },
                  "description": {
                    "type": "string",
                    "example": "longer example text"
                  },
                  "icon": {
                    "type": "string",
                    "example": "example text"
                  },
                  "parent_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "display_order": {
                    "type": "integer",
                    "example": 123
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "category updated successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "category not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "delete": {
        "summary": "Delete a category",
        "tags": [
          "Categories"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "category deleted successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "category not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/course_modules": {
      "get": {
        "summary": "List all course_modules",
        "tags": [
          "Course Modules"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 1
            }
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 10
            }
          },
          {
            "name": "search",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "List of course_modules retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "post": {
        "summary": "Create a new course_module",
        "tags": [
          "Course Modules"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "course_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "title": {
                    "type": "string",
                    "example": "example text"
                  },
                  "description": {
                    "type": "string",
                    "example": "longer example text"
                  },
                  "display_order": {
                    "type": "integer",
                    "example": 123
                  }
                },
                "required": [
                  "course_id",
                  "title",
                  "display_order"
                ]
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "course_module created successfully"
          },
          "400": {
            "description": "Bad request - invalid input"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/course_modules/{id}": {
      "get": {
        "summary": "Get a single course_module by ID",
        "tags": [
          "Course Modules"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "course_module retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "course_module not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "patch": {
        "summary": "Update a course_module",
        "tags": [
          "Course Modules"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "course_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "title": {
                    "type": "string",
                    "example": "example text"
                  },
                  "description": {
                    "type": "string",
                    "example": "longer example text"
                  },
                  "display_order": {
                    "type": "integer",
                    "example": 123
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "course_module updated successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "course_module not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "delete": {
        "summary": "Delete a course_module",
        "tags": [
          "Course Modules"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "course_module deleted successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "course_module not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/lessons": {
      "get": {
        "summary": "List all lessons",
        "tags": [
          "Lessons"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 1
            }
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 10
            }
          },
          {
            "name": "search",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "List of lessons retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "post": {
        "summary": "Create a new lesson",
        "tags": [
          "Lessons"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "module_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "title": {
                    "type": "string",
                    "example": "example text"
                  },
                  "content": {
                    "type": "string",
                    "example": "longer example text"
                  },
                  "type": {
                    "type": "string",
                    "example": "example text"
                  },
                  "video_url": {
                    "type": "string",
                    "example": "example text"
                  },
                  "duration_minutes": {
                    "type": "integer",
                    "example": 123
                  },
                  "attachments": {
                    "type": "object",
                    "example": "example"
                  },
                  "display_order": {
                    "type": "integer",
                    "example": 123
                  },
                  "is_preview": {
                    "type": "boolean",
                    "example": true
                  }
                },
                "required": [
                  "module_id",
                  "title",
                  "type",
                  "display_order",
                  "is_preview"
                ]
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "lesson created successfully"
          },
          "400": {
            "description": "Bad request - invalid input"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/lessons/{id}": {
      "get": {
        "summary": "Get a single lesson by ID",
        "tags": [
          "Lessons"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "lesson retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "lesson not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "patch": {
        "summary": "Update a lesson",
        "tags": [
          "Lessons"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "module_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "title": {
                    "type": "string",
                    "example": "example text"
                  },
                  "content": {
                    "type": "string",
                    "example": "longer example text"
                  },
                  "type": {
                    "type": "string",
                    "example": "example text"
                  },
                  "video_url": {
                    "type": "string",
                    "example": "example text"
                  },
                  "duration_minutes": {
                    "type": "integer",
                    "example": 123
                  },
                  "attachments": {
                    "type": "object",
                    "example": "example"
                  },
                  "display_order": {
                    "type": "integer",
                    "example": 123
                  },
                  "is_preview": {
                    "type": "boolean",
                    "example": true
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "lesson updated successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "lesson not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "delete": {
        "summary": "Delete a lesson",
        "tags": [
          "Lessons"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "lesson deleted successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "lesson not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/enrollments": {
      "get": {
        "summary": "List all enrollments",
        "tags": [
          "Enrollments"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 1
            }
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 10
            }
          },
          {
            "name": "search",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "List of enrollments retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "post": {
        "summary": "Create a new enrollment",
        "tags": [
          "Enrollments"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "course_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "student_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "status": {
                    "type": "string",
                    "example": "active"
                  },
                  "progress_percentage": {
                    "type": "integer",
                    "example": 123
                  },
                  "enrolled_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  },
                  "completed_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  },
                  "expires_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  }
                },
                "required": [
                  "course_id",
                  "student_id",
                  "status",
                  "progress_percentage",
                  "enrolled_at"
                ]
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "enrollment created successfully"
          },
          "400": {
            "description": "Bad request - invalid input"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/enrollments/{id}": {
      "get": {
        "summary": "Get a single enrollment by ID",
        "tags": [
          "Enrollments"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "enrollment retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "enrollment not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "patch": {
        "summary": "Update a enrollment",
        "tags": [
          "Enrollments"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "course_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "student_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "status": {
                    "type": "string",
                    "example": "active"
                  },
                  "progress_percentage": {
                    "type": "integer",
                    "example": 123
                  },
                  "enrolled_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  },
                  "completed_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  },
                  "expires_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "enrollment updated successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "enrollment not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "delete": {
        "summary": "Delete a enrollment",
        "tags": [
          "Enrollments"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "enrollment deleted successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "enrollment not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/lesson_progress": {
      "get": {
        "summary": "List all lesson_progress",
        "tags": [
          "Lesson Progress"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 1
            }
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 10
            }
          },
          {
            "name": "search",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "List of lesson_progress retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "post": {
        "summary": "Create a new lesson_progress",
        "tags": [
          "Lesson Progress"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "lesson_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "student_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "is_completed": {
                    "type": "boolean",
                    "example": true
                  },
                  "watch_time_seconds": {
                    "type": "integer",
                    "example": 123
                  },
                  "completed_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  }
                },
                "required": [
                  "lesson_id",
                  "student_id",
                  "is_completed",
                  "watch_time_seconds"
                ]
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "lesson_progress created successfully"
          },
          "400": {
            "description": "Bad request - invalid input"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/lesson_progress/{id}": {
      "get": {
        "summary": "Get a single lesson_progress by ID",
        "tags": [
          "Lesson Progress"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "lesson_progress retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "lesson_progress not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "patch": {
        "summary": "Update a lesson_progress",
        "tags": [
          "Lesson Progress"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "lesson_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "student_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "is_completed": {
                    "type": "boolean",
                    "example": true
                  },
                  "watch_time_seconds": {
                    "type": "integer",
                    "example": 123
                  },
                  "completed_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "lesson_progress updated successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "lesson_progress not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "delete": {
        "summary": "Delete a lesson_progress",
        "tags": [
          "Lesson Progress"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "lesson_progress deleted successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "lesson_progress not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/quizzes": {
      "get": {
        "summary": "List all quizzes",
        "tags": [
          "Quizzes"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 1
            }
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 10
            }
          },
          {
            "name": "search",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "List of quizzes retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "post": {
        "summary": "Create a new quiz",
        "tags": [
          "Quizzes"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "module_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "title": {
                    "type": "string",
                    "example": "example text"
                  },
                  "description": {
                    "type": "string",
                    "example": "longer example text"
                  },
                  "passing_score": {
                    "type": "integer",
                    "example": 123
                  },
                  "time_limit_minutes": {
                    "type": "integer",
                    "example": 123
                  },
                  "questions": {
                    "type": "object",
                    "example": "example"
                  },
                  "display_order": {
                    "type": "integer",
                    "example": 123
                  }
                },
                "required": [
                  "module_id",
                  "title",
                  "passing_score",
                  "questions",
                  "display_order"
                ]
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "quiz created successfully"
          },
          "400": {
            "description": "Bad request - invalid input"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/quizzes/{id}": {
      "get": {
        "summary": "Get a single quiz by ID",
        "tags": [
          "Quizzes"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "quiz retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "quiz not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "patch": {
        "summary": "Update a quiz",
        "tags": [
          "Quizzes"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "module_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "title": {
                    "type": "string",
                    "example": "example text"
                  },
                  "description": {
                    "type": "string",
                    "example": "longer example text"
                  },
                  "passing_score": {
                    "type": "integer",
                    "example": 123
                  },
                  "time_limit_minutes": {
                    "type": "integer",
                    "example": 123
                  },
                  "questions": {
                    "type": "object",
                    "example": "example"
                  },
                  "display_order": {
                    "type": "integer",
                    "example": 123
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "quiz updated successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "quiz not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "delete": {
        "summary": "Delete a quiz",
        "tags": [
          "Quizzes"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "quiz deleted successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "quiz not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/quiz_attempts": {
      "get": {
        "summary": "List all quiz_attempts",
        "tags": [
          "Quiz Attempts"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 1
            }
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 10
            }
          },
          {
            "name": "search",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "List of quiz_attempts retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "post": {
        "summary": "Create a new quiz_attempt",
        "tags": [
          "Quiz Attempts"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "quiz_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "student_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "score": {
                    "type": "integer",
                    "example": 123
                  },
                  "answers": {
                    "type": "object",
                    "example": "example"
                  },
                  "is_passed": {
                    "type": "boolean",
                    "example": true
                  },
                  "started_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  },
                  "completed_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  }
                },
                "required": [
                  "quiz_id",
                  "student_id",
                  "score",
                  "answers",
                  "is_passed",
                  "started_at"
                ]
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "quiz_attempt created successfully"
          },
          "400": {
            "description": "Bad request - invalid input"
          },
          "401": {
            "description": "Unauthorized"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    },
    "/api/v1/quiz_attempts/{id}": {
      "get": {
        "summary": "Get a single quiz_attempt by ID",
        "tags": [
          "Quiz Attempts"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "quiz_attempt retrieved successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "quiz_attempt not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "patch": {
        "summary": "Update a quiz_attempt",
        "tags": [
          "Quiz Attempts"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "quiz_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "student_id": {
                    "type": "string",
                    "example": "example"
                  },
                  "score": {
                    "type": "integer",
                    "example": 123
                  },
                  "answers": {
                    "type": "object",
                    "example": "example"
                  },
                  "is_passed": {
                    "type": "boolean",
                    "example": true
                  },
                  "started_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  },
                  "completed_at": {
                    "type": "string",
                    "format": "date-time",
                    "example": "2024-01-01T00:00:00Z"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "quiz_attempt updated successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "quiz_attempt not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      },
      "delete": {
        "summary": "Delete a quiz_attempt",
        "tags": [
          "Quiz Attempts"
        ],
        "security": [
          {
            "apiKey": []
          },
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "quiz_attempt deleted successfully"
          },
          "401": {
            "description": "Unauthorized"
          },
          "404": {
            "description": "quiz_attempt not found"
          },
          "500": {
            "description": "Server error"
          }
        }
      }
    }
  }
};
  return c.json(spec);
});

// Root endpoint - shows welcome message with links
app.get('/', (c) => {
  const baseUrl = new URL(c.req.url).origin;
  console.log('\n🚀 onl API Server');
  console.log('📚 API Documentation: ' + baseUrl + '/docs');
  console.log('🏥 Health Check: ' + baseUrl + '/health');
  console.log('🔧 API Base: ' + baseUrl + '/api/v1\n');

  return c.json({
    success: true,
    message: 'Welcome to onl API',
    version: '1.0.0',
    documentation: baseUrl + '/docs',
    health: baseUrl + '/health',
    apiBase: baseUrl + '/api/v1',
    authentication: {
      howTo: [
        '1. Register: POST ' + baseUrl + '/api/v1/auth/register',
        '2. Login: POST ' + baseUrl + '/api/v1/auth/login (returns JWT token)',
        '3. Use token: Add header "Authorization: Bearer YOUR_JWT_TOKEN"',
        '4. In Swagger UI: Click "Authorize" button and paste your JWT token',
      ],
    },
  });
});

// 404 handler
app.notFound((c) => {
  return c.json({
    success: false,
    message: 'Not Found',
    path: c.req.path,
  }, 404);
});

export default app;
