import { Request, Response } from 'express';
import { db } from '../../db';
import { notification, user } from '../../db/schema';
import { eq, desc } from 'drizzle-orm';

export const getNotifications = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    
    if (!userId) {
      return res.status(400).json({ error: 'Missing userId' });
    }

    const notifications = await db.query.notification.findMany({
      where: eq(notification.userId, userId),
      orderBy: [desc(notification.createdAt)],
      limit: 20
    });

    // Manually join the source user info to avoid complex Drizzle relation setup for now
    const enhancedNotifications = await Promise.all(notifications.map(async (n) => {
      const sourceUser = await db.query.user.findFirst({
        where: eq(user.id, n.sourceUserId)
      });
      return {
        ...n,
        sourceUser
      };
    }));

    res.status(200).json(enhancedNotifications);
  } catch (error) {
    console.error('Error getting notifications:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const { notificationId } = req.body;
    
    if (!notificationId) {
      return res.status(400).json({ error: 'Missing notificationId' });
    }

    await db.update(notification)
      .set({ isRead: true })
      .where(eq(notification.id, notificationId));

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error marking notification read:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
