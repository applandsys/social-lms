import express from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';
import pino from 'pino';

const app = express();
export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  ...(process.env.NODE_ENV !== 'production' && {
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true
      }
    }
  })
});

// Middlewares
app.use(cors({
  origin: true, // Reflects the request's origin, allowing access from anywhere
  credentials: true
}));

import { toNodeHandler } from "better-auth/node";
import { auth } from "./modules/auth/auth.service";

app.use((req, res, next) => {
  // If the frontend is misconfigured and sends a double /api/api/ path,
  // we gracefully catch it and rewrite it to just /api/
  if (req.url.startsWith('/api/api/')) {
    req.url = req.url.replace('/api/api/', '/api/');
  }
  next();
});

app.use((req, res, next) => {
  // Intercept missing /auth in auth-related routes
  const authRoutes = [
    '/api/sign-in', '/api/sign-up', '/api/session', '/api/get-session', '/api/sign-out',
    '/api/forget-password', '/api/reset-password', '/api/verify-email',
    '/api/send-verification-email', '/api/oauth', '/api/callback',
    '/api/change-password', '/api/change-email', '/api/update-user', '/api/error'
  ];

  if (authRoutes.some(route => req.url.startsWith(route))) {
    req.url = req.url.replace('/api/', '/api/auth/');
    return toNodeHandler(auth)(req, res);
  }

  if (req.url.startsWith('/api/auth')) {
    return toNodeHandler(auth)(req, res);
  }
  next();
});



app.use(express.json());
app.use(pinoHttp({ logger }));

import { postRouter } from "./modules/post/post.routes";
import { uploadRouter } from "./modules/upload/upload.routes";
import { followRouter } from "./modules/follow/follow.routes";
import { notificationRouter } from "./modules/notification/notification.routes";
import { userRouter } from "./modules/users/user.routes";
import groupRouter from "./modules/group/group.routes";
import pageRouter from "./modules/page/page.routes";
import studyAbroadOfferRouter from "./modules/study-abroad-offer/study-abroad-offer.routes";
import bkashRouter from "./modules/bkash/bkash.routes";
import marketplaceCategoryRouter from "./modules/marketplace-category/marketplace-category.routes";
import locationRouter from "./modules/location/location.routes";
import { marketplacePostRouter } from "./modules/marketplace-post/marketplace-post.routes";
// Routes
app.use("/api/posts", postRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/follow", followRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/users", userRouter);
app.use("/api/groups", groupRouter);
app.use("/api/pages", pageRouter);
app.use("/api/study-abroad-offers", studyAbroadOfferRouter);
app.use("/api/bkash", bkashRouter);
app.use("/api/categories/marketplace", marketplaceCategoryRouter);
app.use("/api/locations", locationRouter);
app.use("/api/marketplace-posts", marketplacePostRouter);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default app;
