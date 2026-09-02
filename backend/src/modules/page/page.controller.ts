import { Request, Response } from "express";
import { db } from "../../db";
import { page, user, pageLike } from "../../db/schema";
import { auth } from "../auth/auth.service";
import { desc, eq, count, and } from "drizzle-orm";

export const getPageById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const session = await auth.api.getSession({ headers: req.headers as any });

    const result = await db
      .select({
        id: page.id,
        name: page.name,
        category: page.category,
        shortDescription: page.shortDescription,
        banner: page.banner,
        creatorId: page.creatorId,
        createdAt: page.createdAt,
        creator: {
          id: user.id,
          name: user.name,
          image: user.image,
        },
      })
      .from(page)
      .leftJoin(user, eq(page.creatorId, user.id))
      .where(eq(page.id, id))
      .limit(1);

    if (result.length === 0) {
      return res.status(404).json({ error: "Page not found" });
    }

    const pageData = result[0];

    const likesResult = await db.select({ count: count() }).from(pageLike).where(eq(pageLike.pageId, pageData.id));
    const likesCount = likesResult[0]?.count || 0;

    let isLiked = false;
    if (session?.user) {
      const userLike = await db.select().from(pageLike).where(and(eq(pageLike.pageId, pageData.id), eq(pageLike.userId, session.user.id))).limit(1);
      isLiked = userLike.length > 0;
    }

    res.json({ ...pageData, likesCount, isLiked });
  } catch (error) {
    console.error("Error fetching page:", error);
    res.status(500).json({ error: "Failed to fetch page" });
  }
};

export const toggleLikePage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const session = await auth.api.getSession({ headers: req.headers as any });

    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const existingLike = await db.select().from(pageLike).where(and(eq(pageLike.pageId, id), eq(pageLike.userId, session.user.id))).limit(1);

    if (existingLike.length > 0) {
      // Unlike
      await db.delete(pageLike).where(eq(pageLike.id, existingLike[0].id));
      res.json({ liked: false });
    } else {
      // Like
      await db.insert(pageLike).values({
        pageId: id,
        userId: session.user.id,
      });
      res.json({ liked: true });
    }
  } catch (error) {
    console.error("Error toggling like:", error);
    res.status(500).json({ error: "Failed to toggle like" });
  }
};

export const createPage = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { name, category, shortDescription, banner } = req.body;

    if (!name || !category || !shortDescription) {
      return res.status(400).json({ error: "Name, category, and short description are required" });
    }

    // Check limit
    const existingPages = await db.select({ value: count() }).from(page).where(eq(page.creatorId, session.user.id));
    const userPageCount = existingPages[0]?.value || 0;

    if (userPageCount >= 5) {
      return res.status(400).json({ error: "Maximum limit of 5 pages reached" });
    }

    const [newPage] = await db.insert(page).values({
      name,
      category,
      shortDescription,
      banner: banner || null,
      creatorId: session.user.id,
    }).returning();

    res.status(201).json(newPage);
  } catch (error) {
    console.error("Error creating page:", error);
    res.status(500).json({ error: "Failed to create page" });
  }
};

export const getMyPages = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const myPages = await db
      .select({
        id: page.id,
        name: page.name,
        category: page.category,
        shortDescription: page.shortDescription,
        banner: page.banner,
        createdAt: page.createdAt,
        likesCount: count(pageLike.id),
      })
      .from(page)
      .leftJoin(pageLike, eq(pageLike.pageId, page.id))
      .where(eq(page.creatorId, session.user.id))
      .groupBy(page.id)
      .orderBy(desc(page.createdAt));

    res.json(myPages);
  } catch (error) {
    console.error("Error fetching pages:", error);
    res.status(500).json({ error: "Failed to fetch pages" });
  }
};

export const getAllPages = async (req: Request, res: Response) => {
  try {
    const allPages = await db
      .select({
        id: page.id,
        name: page.name,
        category: page.category,
        shortDescription: page.shortDescription,
        banner: page.banner,
        createdAt: page.createdAt,
        likesCount: count(pageLike.id),
      })
      .from(page)
      .leftJoin(pageLike, eq(pageLike.pageId, page.id))
      .groupBy(page.id)
      .orderBy(desc(page.createdAt));

    res.json(allPages);
  } catch (error) {
    console.error("Error fetching all pages:", error);
    res.status(500).json({ error: "Failed to fetch all pages" });
  }
};
