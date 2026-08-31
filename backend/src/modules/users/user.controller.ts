import { Request, Response } from "express";
import { db } from "../../db";
import { user, post } from "../../db/schema";
import { eq, desc } from "drizzle-orm";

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
