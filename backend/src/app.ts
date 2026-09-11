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
const allowedOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',').map((url) => url.trim())
  : ['http://localhost:3000', 'http://localhost:3020', 'https://ogobd.com', 'https://www.ogobd.com'];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
      callback(null, true);
    } else {
      callback(new Error(`Not allowed by CORS: ${origin}`));
    }
  },
  credentials: true
}));

import { toNodeHandler } from "better-auth/node";
import { auth } from "./modules/auth/auth.service";

app.use((req, res, next) => {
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
// Routes
app.use("/api/posts", postRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/follow", followRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/users", userRouter);
app.use("/api/groups", groupRouter);
app.use("/api/pages", pageRouter);
app.use("/api/study-abroad-offers", studyAbroadOfferRouter);
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default app;
