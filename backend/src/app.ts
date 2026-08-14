import express from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';
import pino from 'pino';

const app = express();
export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true
    }
  }
});

// Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(pinoHttp({ logger }));

import { authRouter } from "./modules/auth/auth.routes";
import { postRouter } from "./modules/post/post.routes";

// Routes
app.use("/api/auth", authRouter);
app.use("/api/posts", postRouter);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default app;
