# Production Ramp-Up Management System

Phase 1 foundation for a multi-factory PPC planning application.

## Technology

- Next.js App Router (JavaScript)
- React
- MongoDB + Mongoose
- Lucide icons
- Responsive CSS dashboard shell

## Requirements

- Node.js 20.9 or later
- MongoDB database (local or MongoDB Atlas)

## Setup

1. Extract this project.
2. Open the project folder in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env.local`.
5. Set `MONGODB_URI` in `.env.local`.
6. Start development:

   ```bash
   npm run dev
   ```

7. Open http://localhost:3000.

## Database health check

Open:

```text
http://localhost:3000/api/health
```

A successful response confirms that the application can connect to MongoDB.

## Included in this foundation

- Responsive application shell and dashboard preview
- MongoDB connection helper with development connection caching
- Factory model
- Production line model linked to a factory
- Database health-check API route
- Environment variable example

## Not implemented yet

- Authentication and role-based authorization
- Factory and line CRUD screens
- Production order and allocation models
- Ramp-up calculation engine
- Actual production import workflow
- Production schedule and monitoring

These are intentionally staged for the next implementation steps.

## Initial data design rules

- Factory codes are globally unique.
- Production line codes are unique within a factory.
- Every production line belongs to one factory.
- Future order allocations will reference both a factory and a production line.
- Production quantities will be stored as numeric values with an explicit unit.
