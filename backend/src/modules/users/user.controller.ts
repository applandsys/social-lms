import { Request, Response } from "express";
import { db } from "../../db";
import { user, post, follow } from "../../db/schema";
import { eq, desc, count, or, and } from "drizzle-orm";

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await db.query.user.findMany();
    
    // Calculate post counts
    const usersWithCounts = await Promise.all(users.map(async (u) => {
      const postResult = await db.select({ count: count() }).from(post).where(eq(post.authorId, u.id));
      return { ...u, postCount: postResult[0]?.count || 0 };
    }));

    // Sort by post count descending
    usersWithCounts.sort((a, b) => b.postCount - a.postCount);

    res.status(200).json(usersWithCounts.slice(0, 20));
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

export const getUserProfile = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ error: "Missing user ID" });
    }

    const userProfile = await db.query.user.findFirst({
      where: eq(user.id, id)
    });

    if (!userProfile) {
      return res.status(404).json({ error: "User not found" });
    }

    // Omit sensitive data if any, but since it's just profile data, we can send most of it
    res.status(200).json(userProfile);
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ error: "Failed to fetch user profile" });
  }
};

export const getUserPosts = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: "Missing user ID" });
    }

    const posts = await db
      .select({
        id: post.id,
        content: post.content,
        image: post.image,
        likes: post.likes,
        comments: post.comments,
        shares: post.shares,
        createdAt: post.createdAt,
        author: {
          id: user.id,
          name: user.name,
          image: user.image,
          nickname: user.nickname
        }
      })
      .from(post)
      .innerJoin(user, eq(post.authorId, user.id))
      .where(eq(post.authorId, id))
      .orderBy(desc(post.createdAt));

    res.status(200).json(posts);
  } catch (error) {
    console.error("Error fetching user posts:", error);
    res.status(500).json({ error: "Failed to fetch user posts" });
  }
};

export const getUserStats = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: "Missing user ID" });
    }

    // Get post count
    const postResult = await db.select({ count: count() }).from(post).where(eq(post.authorId, id));
    const postCount = postResult[0]?.count || 0;

    // Get followers count
    const followerResult = await db.select({ count: count() }).from(follow)
      .where(eq(follow.followingId, id));
    const followersCount = followerResult[0]?.count || 0;

    // Get following count
    const followingResult = await db.select({ count: count() }).from(follow)
      .where(eq(follow.followerId, id));
    const followingCount = followingResult[0]?.count || 0;

    res.status(200).json({ postCount, followersCount, followingCount });
  } catch (error) {
    console.error("Error fetching user stats:", error);
    res.status(500).json({ error: "Failed to fetch user stats" });
  }
};

export const updateUserProfile = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (!id) {
      return res.status(400).json({ error: "Missing user ID" });
    }

    // In a real app, verify that req.user.id === id (authentication/authorization)
    
    await db.update(user).set({
      ...updateData,
      updatedAt: new Date()
    }).where(eq(user.id, id));

    const updatedUser = await db.query.user.findFirst({
      where: eq(user.id, id)
    });

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error updating user profile:", error);
    res.status(500).json({ error: "Failed to update user profile" });
  }
};
