import { createServer } from 'http';
import { Server } from 'socket.io';
import app, { logger } from './app';
import 'dotenv/config';

const port = process.env.PORT || 8000;

const httpServer = createServer(app);

// Initialize Socket.io
export const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL
      ? process.env.FRONTEND_URL.split(',').map((url) => url.trim())
      : ['http://localhost:3000', 'http://localhost:3020', 'https://ogobd.com', 'https://www.ogobd.com'],
    methods: ['GET', 'POST'],
    credentials: true,
  }
});

io.on('connection', (socket) => {
  logger.info(`User connected via socket: ${socket.id}`);
  
  socket.on('disconnect', () => {
    logger.info(`User disconnected: ${socket.id}`);
  });
});

httpServer.listen(Number(port), '0.0.0.0', () => {
  logger.info(`Server is running on port ${port} (0.0.0.0)`);
});
