import { Router } from 'express';
import { getNotifications, markAsRead } from './notification.controller';

export const notificationRouter = Router();

notificationRouter.get('/:userId', getNotifications);
notificationRouter.post('/mark-read', markAsRead);
