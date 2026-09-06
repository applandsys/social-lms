import { Request, Response } from "express";
import { db } from "../../db";
import { post, user, postLike, comment, savedPost } from "../../db/schema";
import { auth } from "../auth/auth.service";
import { desc, eq, and, sql } from "drizzle-orm";

export const getPosts = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    const currentUserId = session?.user?.id || null;

    const posts = await db
      .select({
        id: post.id,
        content: post.content,
        image: post.image,
        images: post.images,
        backgroundColor: post.backgroundColor,
        youtubeLink: post.youtubeLink,
        likes: post.likes,
        comments: post.comments,
        shares: post.shares,
        createdAt: post.createdAt,
        author: {
          id: user.id,
          name: user.name,
          image: user.image,
          nickname: user.nickname
        },
        isLiked: currentUserId 
          ? sql<boolean>`exists(select 1 from "postLike" where "postLike"."postId" = ${post.id} and "postLike"."userId" = ${currentUserId})`
          : sql<boolean>`false`,
        isSaved: currentUserId
          ? sql<boolean>`exists(select 1 from "savedPost" where "savedPost"."postId" = ${post.id} and "savedPost"."userId" = ${currentUserId})`
          : sql<boolean>`false`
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
    const session = await auth.api.getSession({ headers: req.headers as any });
    
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { content, image, images, backgroundColor, youtubeLink, groupId, pageId } = req.body;

    if (!content && !image && (!images || images.length === 0) && !youtubeLink) {
      return res.status(400).json({ error: "Content, image, images, or youtube link is required" });
    }

    const [newPost] = await db.insert(post).values({
      authorId: session.user.id,
      groupId: groupId || null,
      pageId: pageId || null,
      content: content || "",
      image: image || null,
      images: images || null,
      backgroundColor: backgroundColor || null,
      youtubeLink: youtubeLink || null,
    }).returning();

    await db.update(user).set({ points: sql`${user.points} + 5` }).where(eq(user.id, session.user.id));

    // Fetch the inserted post with author details to return
    const [postWithAuthor] = await db
      .select({
        id: post.id,
        content: post.content,
        image: post.image,
        images: post.images,
        backgroundColor: post.backgroundColor,
        youtubeLink: post.youtubeLink,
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

export const toggleLike = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session || !session.user) return res.status(401).json({ error: "Unauthorized" });

    const { postId } = req.params;

    const existingLike = await db.select().from(postLike).where(
      and(eq(postLike.postId, postId), eq(postLike.userId, session.user.id))
    );

    if (existingLike.length > 0) {
      await db.delete(postLike).where(eq(postLike.id, existingLike[0].id));
      await db.update(post).set({ likes: sql`${post.likes} - 1` }).where(eq(post.id, postId));
      res.json({ liked: false });
    } else {
      await db.insert(postLike).values({ postId, userId: session.user.id });
      await db.update(post).set({ likes: sql`${post.likes} + 1` }).where(eq(post.id, postId));
      await db.update(user).set({ points: sql`${user.points} + 5` }).where(eq(user.id, session.user.id));
      res.json({ liked: true });
    }
  } catch (error) {
    console.error("Error toggling like:", error);
    res.status(500).json({ error: "Failed to toggle like" });
  }
};

export const getComments = async (req: Request, res: Response) => {
  try {
    const { postId } = req.params;
    const comments = await db
      .select({
        id: comment.id,
        content: comment.content,
        createdAt: comment.createdAt,
        author: {
          id: user.id,
          name: user.name,
          image: user.image
        }
      })
      .from(comment)
      .innerJoin(user, eq(comment.authorId, user.id))
      .where(eq(comment.postId, postId))
      .orderBy(desc(comment.createdAt));

    res.json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    res.status(500).json({ error: "Failed to fetch comments" });
  }
};

export const addComment = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session || !session.user) return res.status(401).json({ error: "Unauthorized" });

    const { postId } = req.params;
    const { content } = req.body;

    if (!content) return res.status(400).json({ error: "Content is required" });

    const [newComment] = await db.insert(comment).values({
      postId,
      authorId: session.user.id,
      content
    }).returning();

    await db.update(post).set({ comments: sql`${post.comments} + 1` }).where(eq(post.id, postId));
    await db.update(user).set({ points: sql`${user.points} + 5` }).where(eq(user.id, session.user.id));

    const [commentWithAuthor] = await db
      .select({
        id: comment.id,
        content: comment.content,
        createdAt: comment.createdAt,
        author: {
          id: user.id,
          name: user.name,
          image: user.image
        }
      })
      .from(comment)
      .innerJoin(user, eq(comment.authorId, user.id))
      .where(eq(comment.id, newComment.id));

    res.status(201).json(commentWithAuthor);
  } catch (error) {
    console.error("Error adding comment:", error);
    res.status(500).json({ error: "Failed to add comment" });
  }
};

export const toggleSavePost = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session || !session.user) return res.status(401).json({ error: "Unauthorized" });

    const { postId } = req.params;

    const existingSave = await db.select().from(savedPost).where(
      and(eq(savedPost.postId, postId), eq(savedPost.userId, session.user.id))
    );

    if (existingSave.length > 0) {
      await db.delete(savedPost).where(eq(savedPost.id, existingSave[0].id));
      res.json({ saved: false });
    } else {
      await db.insert(savedPost).values({ postId, userId: session.user.id });
      res.json({ saved: true });
    }
  } catch (error) {
    console.error("Error toggling save post:", error);
    res.status(500).json({ error: "Failed to toggle save post" });
  }
};

export const getSavedPosts = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session || !session.user) return res.status(401).json({ error: "Unauthorized" });

    const currentUserId = session.user.id;

    const posts = await db
      .select({
        id: post.id,
        content: post.content,
        image: post.image,
        images: post.images,
        backgroundColor: post.backgroundColor,
        youtubeLink: post.youtubeLink,
        likes: post.likes,
        comments: post.comments,
        shares: post.shares,
        createdAt: post.createdAt,
        author: {
          id: user.id,
          name: user.name,
          image: user.image,
          nickname: user.nickname
        },
        isLiked: sql<boolean>`exists(select 1 from "postLike" where "postLike"."postId" = ${post.id} and "postLike"."userId" = ${currentUserId})`,
        isSaved: sql<boolean>`true`
      })
      .from(savedPost)
      .innerJoin(post, eq(savedPost.postId, post.id))
      .innerJoin(user, eq(post.authorId, user.id))
      .where(eq(savedPost.userId, currentUserId))
      .orderBy(desc(savedPost.createdAt));

    res.json(posts);
  } catch (error) {
    console.error("Error fetching saved posts:", error);
    res.status(500).json({ error: "Failed to fetch saved posts" });
  }
};
