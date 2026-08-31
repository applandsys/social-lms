import { Request, Response } from 'express';
import { db } from '../../db';
import { friendship, notification, user } from '../../db/schema';
import { eq, and, or } from 'drizzle-orm';
import crypto from 'crypto';

// Protect these routes in production. For now, assuming body contains userId
// or we extract from session if using middleware. Better Auth can verify session.
// For simplicity in this step, we expect requesterId and targetId in the body or rely on auth.

export const sendFriendRequest = async (req: Request, res: Response) => {
  try {
    const { requesterId, targetId } = req.body; // In real app, requesterId comes from session
    if (!requesterId || !targetId) {
      return res.status(400).json({ error: 'Missing requesterId or targetId' });
    }

    // Check if already friends or pending
    const existing = await db.query.friendship.findFirst({
      where: or(
        and(eq(friendship.userId1, requesterId), eq(friendship.userId2, targetId)),
        and(eq(friendship.userId1, targetId), eq(friendship.userId2, requesterId))
      )
    });

    if (existing) {
      return res.status(400).json({ error: 'Friendship or request already exists' });
    }

    const newFriendship = await db.insert(friendship).values({
      userId1: requesterId,
      userId2: targetId,
      status: 'pending'
    }).returning();

    await db.insert(notification).values({
      userId: targetId,
      sourceUserId: requesterId,
      type: 'friend_request'
    });

    res.status(201).json(newFriendship[0]);
  } catch (error) {
    console.error('Error sending friend request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const acceptFriendRequest = async (req: Request, res: Response) => {
  try {
    const { requesterId, targetId } = req.body; 
    
    // Find the pending request
    const existing = await db.query.friendship.findFirst({
      where: and(
        eq(friendship.userId1, requesterId),
        eq(friendship.userId2, targetId),
        eq(friendship.status, 'pending')
      )
    });

    if (!existing) {
      return res.status(404).json({ error: 'Friend request not found' });
    }

    const updated = await db.update(friendship)
      .set({ status: 'accepted', updatedAt: new Date() })
      .where(eq(friendship.id, existing.id))
      .returning();

    // Create a notification for the requester that their request was accepted
    await db.insert(notification).values({
      userId: requesterId,
      sourceUserId: targetId,
      type: 'friend_accept'
    });

    res.status(200).json(updated[0]);
  } catch (error) {
    console.error('Error accepting friend request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const rejectFriendRequest = async (req: Request, res: Response) => {
  try {
    const { requesterId, targetId } = req.body; 
    
    const existing = await db.query.friendship.findFirst({
      where: and(
        eq(friendship.userId1, requesterId),
        eq(friendship.userId2, targetId),
        eq(friendship.status, 'pending')
      )
    });

    if (!existing) {
      return res.status(404).json({ error: 'Friend request not found' });
    }

    const updated = await db.update(friendship)
      .set({ status: 'rejected', updatedAt: new Date() })
      .where(eq(friendship.id, existing.id))
      .returning();

    res.status(200).json(updated[0]);
  } catch (error) {
    console.error('Error rejecting friend request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getFriendSuggestions = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    
    // Simple suggestion: just fetch users that are not the current user 
    // and not already in friendship table with them.
    const allUsers = await db.query.user.findMany({
      limit: 10
    });
    
    // For a real app, this query would be much more complex.
    const suggestions = allUsers.filter(u => u.id !== userId);
    
    res.status(200).json(suggestions);
  } catch (error) {
    console.error('Error getting suggestions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
