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
app.use(cors());
app.use(express.json());
app.use(pinoHttp({ logger }));

import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth";

// Routes
app.use("/api/auth", toNodeHandler(auth));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default app;
