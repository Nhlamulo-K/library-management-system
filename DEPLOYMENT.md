# Deployment Guide

This document explains the steps used to deploy the Library Management System frontend, backend and database.

## Deployment Services

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend API | Render |
| PostgreSQL Database | Neon |

## 1. Database Deployment Using Neon

The application uses PostgreSQL hosted on Neon.

### Steps followed

1. Created a Neon account.
2. Created a new PostgreSQL project named `library-management-system`.
3. Selected AWS Europe (Frankfurt) as the database region.
4. Obtained the pooled PostgreSQL connection string from the Neon dashboard.
5. Updated the backend's `DATABASE_URL` environment variable to use the Neon connection string.
6. Kept the database credentials out of the Git repository.

### Apply database migrations

From the backend directory, ran:

```bash
npx prisma migrate deploy
```

This applied the existing Prisma migrations to the hosted database.

### Seed the database

Ran:

```bash
npx prisma db seed
```

This populated the database with the initial genres, books and library spaces.

## 2. Backend API Deployment Using Render

The NestJS backend was deployed using Render.

### Steps followed

1. Created a Render account.
2. Connected the GitHub account to Render.
3. Selected the `Nhlamulo-K/library-management-system` repository.
4. Created a new Web Service.
5. Configured the service as follows:

| Setting | Value |
|---|---|
| Service name | `library-management-api` |
| Runtime | Node |
| Branch | `main` |
| Root directory | `api` |
| Region | Frankfurt (if available) |
| Instance type | Free |

### Build command

Configured the following build command:

```bash
npm install --include=dev && npx prisma generate && npm run build
```

Development dependencies are included during installation because the NestJS build requires the development tooling.

### Start command

Configured the following start command:

```bash
npx prisma migrate deploy && node dist/main.js
```

This applies any pending production migrations before starting the compiled NestJS application.

### Environment variables

Added the following environment variables in the Render dashboard:

| Variable | Description |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `JWT_SECRET` | Secret used for JWT authentication |
| `NODE_ENV` | `production` |

The actual secret values are stored securely in Render and are not included in this repository.

### Verify the backend

After deployment, checked the API using its public URL:

https://library-management-api-5y1k.onrender.com

The books endpoint was also checked to confirm that the API could retrieve data from the hosted database.

## 3. Frontend Deployment Using Vercel

The React frontend was deployed using Vercel.

### Steps followed

1. Created a Vercel account.
2. Connected the GitHub account.
3. Imported the `Nhlamulo-K/library-management-system` repository.
4. Configured the project as follows:

| Setting | Value |
|---|---|
| Project name | `library-management-client` |
| Framework preset | Vite |
| Root directory | `client` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |

### Environment variables

Added the following environment variable in the Vercel project settings:

| Variable | Value |
|---|---|
| `VITE_API_URL` | `https://library-management-api-5y1k.onrender.com` |

This allows the frontend to communicate with the deployed backend API.

### Deploy the frontend

1. Saved the project configuration and environment variable.
2. Triggered the Vercel deployment.
3. Waited for the production build to complete.
4. Opened the deployed frontend to verify that the application loaded and displayed books.

## 4. Live Application URLs

**Frontend application:**

https://library-management-client-seven-delta.vercel.app/

**Backend API:**

https://library-management-api-5y1k.onrender.com

## 5. Deployment Verification

After deployment, the following functionality was checked:

- Frontend loads successfully.
- Books are retrieved from the hosted database.
- Patron registration works.
- User login works.
- Borrow requests can be submitted.
- Frontend communicates with the deployed backend.

## 6. Automatic Deployment

Both Render and Vercel are connected to the GitHub repository.

The production branch is `main`.

When changes are pushed to `main`, the connected platforms can automatically trigger new deployments.

Changes pushed only to other branches do not automatically update the production deployment unless those changes are merged into `main`.

## 7. Important Notes

- Never commit `.env` files or expose database credentials and JWT secrets.
- Keep production environment variables configured in the hosting dashboards.
- Use `npx prisma migrate deploy` for production migrations rather than `npx prisma migrate dev`.
- Render's free service may experience cold starts or usage limitations.
- Vercel and Render deployments should be checked after significant changes to ensure the application remains functional.
