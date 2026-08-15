import { Request, Response } from "express";
import { db } from "../../db";
import { post, user } from "../../db/schema";
import { auth } from "../auth/auth.service";
import { desc, eq } from "drizzle-orm";

export const getPosts = async (req: Request, res: Response) => {
  try {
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
      .orderBy(desc(post.createdAt));

    res.json(posts);
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
};

export const createPost = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers });
    
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { content, image } = req.body;

    if (!content) {
      return res.status(400).json({ error: "Content is required" });
    }

    const [newPost] = await db.insert(post).values({
      authorId: session.user.id,
      content,
      image: image || null,
    }).returning();

    // Fetch the inserted post with author details to return
    const [postWithAuthor] = await db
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
      .where(eq(post.id, newPost.id));

    res.status(201).json(postWithAuthor);
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ error: "Failed to create post" });
  }
};
