# LMS Project Deployment Guide

This guide will walk you through the process of deploying the LMS project (Frontend and Backend) using **Coolify**.

## Prerequisites
- A running Coolify instance.
- A PostgreSQL database (can be provisioned via Coolify).
- GitHub/GitLab repository connected to Coolify.

---

## 1. Database Setup

1. In your Coolify dashboard, navigate to **Resources** > **Add New** > **Database** > **PostgreSQL**.
2. Configure your database name, user, and password, then deploy.
3. Once deployed, note down the **Internal Database URL** (if the backend is on the same server) or the **External Database URL**.

---

## 2. Deploying the Backend (Express.js)

The backend is built with Node.js/Express and uses a custom `Dockerfile` for deployment.

1. Go to **Resources** > **Add New** > **Project** and select your repository.
2. Set the Base Directory to `/backend`.
3. Choose **Docker** as the Build Pack.
4. Coolify will automatically detect the `Dockerfile` inside the `backend` folder.
5. In the **Environment Variables** section, add your necessary backend `.env` variables. Importantly, set the database URL:
   - `DATABASE_URL`: `your-postgres-database-url-here`
   - `PORT`: `8000` (Matches the Dockerfile)
6. **Important Note**: Expose port `8000` in the Coolify configuration.
7. Click **Deploy**.

### Database Migration

Once the backend is deployed (or locally before deployment if the DB is exposed externally), you need to push your Drizzle schema to the database.

To run migrations directly on your production database via Coolify terminal or locally with the production DB URL:

```bash
# Using Drizzle Kit to push schema directly to the database
npm run db:push
```

If you prefer to generate and apply migrations manually:
```bash
# Generate SQL migration files
npm run db:generate
```
*(Ensure `DATABASE_URL` is set in your environment before running migration commands)*

---

## 3. Deploying the Frontend (Next.js)

The frontend is a Next.js application that can be seamlessly deployed using Nixpacks in Coolify.

1. Go to **Resources** > **Add New** > **Project** and select your repository.
2. Set the Base Directory to `/frontend/web`.
3. Choose **Nixpacks** as the Build Pack. Nixpacks natively supports Next.js applications and will build it out of the box.
4. Set your Build Command and Start Command (Nixpacks will usually auto-detect these):
   - **Build Command**: `npm run build`
   - **Start Command**: `npm run start`
5. Set your frontend environment variables in the **Environment Variables** tab. Make sure to specify your backend API URL if needed (e.g., `NEXT_PUBLIC_API_URL`).
6. Click **Deploy**.

---

## Summary

After following these steps, you will have:
- A PostgreSQL database running.
- Your Node.js/Express backend running via Docker (listening on port 8000).
- Your Next.js frontend running via Nixpacks.
