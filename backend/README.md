# onl - Backend

Hono.js API running on Cloudflare Workers.

## Getting Started

```bash
npm install
npm run dev
```

The server will start at http://localhost:4000

## 📚 API Documentation

Once the server is running, access the interactive API documentation:

- **Swagger UI**: http://localhost:4000/docs
- **OpenAPI Spec**: http://localhost:4000/openapi.json
- **Health Check**: http://localhost:4000/health
- **API Base**: http://localhost:4000/api/v1

## Deployment

```bash
npm run deploy
```

## Database Setup

Run the schema:
```bash
psql -f schema.sql
```

Run seed data:
```bash
psql -f seed.sql
```

## Environment Variables

Copy `.env.example` to `.dev.vars` and update with your values.
