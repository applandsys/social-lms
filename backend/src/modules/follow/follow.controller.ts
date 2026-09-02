import { Request, Response } from 'express';
import { db } from '../../db';
import { follow, notification, user } from '../../db/schema';
import { eq, and, count, desc } from 'drizzle-orm';
import { post } from '../../db/schema';

export const followUser = async (req: Request, res: Response) => {
  try {
    const { followerId, followingId } = req.body;
    if (!followerId || !followingId) {
      return res.status(400).json({ error: 'Missing followerId or followingId' });
    }
    
    if (followerId === followingId) {
      return res.status(400).json({ error: 'Cannot follow yourself' });
    }

    const existing = await db.query.follow.findFirst({
      where: and(eq(follow.followerId, followerId), eq(follow.followingId, followingId))
    });

    if (existing) {
      return res.status(400).json({ error: 'Already following' });
    }

    const newFollow = await db.insert(follow).values({
      followerId,
      followingId
    }).returning();

    await db.insert(notification).values({
      userId: followingId,
      sourceUserId: followerId,
      type: 'new_follower'
    });

    res.status(201).json(newFollow[0]);
  } catch (error) {
    console.error('Error following user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const unfollowUser = async (req: Request, res: Response) => {
  try {
    const { followerId, followingId } = req.body; 
    
    const existing = await db.query.follow.findFirst({
      where: and(
        eq(follow.followerId, followerId),
        eq(follow.followingId, followingId)
      )
    });

    if (!existing) {
      return res.status(404).json({ error: 'Follow record not found' });
    }

    const deleted = await db.delete(follow)
      .where(eq(follow.id, existing.id))
      .returning();

    res.status(200).json(deleted[0]);
  } catch (error) {
    console.error('Error unfollowing user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getFollowSuggestions = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    
    const allUsers = await db.query.user.findMany({
      limit: 10
    });
    
    // In a real app, exclude users we already follow.
    const suggestions = allUsers.filter(u => u.id !== userId);
    
    res.status(200).json(suggestions);
  } catch (error) {
    console.error('Error getting follow suggestions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getFollowers = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    
    // Find all users who follow this userId
    const followers = await db
      .select({
        id: user.id,
        name: user.name,
        image: user.image,
      })
      .from(follow)
      .innerJoin(user, eq(follow.followerId, user.id))
      .where(eq(follow.followingId, userId));

    // Calculate post counts
    const followersWithCounts = await Promise.all(followers.map(async (f) => {
      const postResult = await db.select({ count: count() }).from(post).where(eq(post.authorId, f.id));
      return { ...f, postCount: postResult[0]?.count || 0 };
    }));

    // Sort by post count descending
    followersWithCounts.sort((a, b) => b.postCount - a.postCount);

    res.status(200).json(followersWithCounts);
  } catch (error) {
    console.error('Error getting followers:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
