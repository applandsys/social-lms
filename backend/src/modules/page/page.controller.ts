import { Request, Response } from "express";
import { db } from "../../db";
import { page, user } from "../../db/schema";
import { auth } from "../auth/auth.service";
import { desc, eq, count } from "drizzle-orm";

export const getPageById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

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

    res.json(result[0]);
  } catch (error) {
    console.error("Error fetching page:", error);
    res.status(500).json({ error: "Failed to fetch page" });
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
      })
      .from(page)
      .where(eq(page.creatorId, session.user.id))
      .orderBy(desc(page.createdAt));

    res.json(myPages);
  } catch (error) {
    console.error("Error fetching pages:", error);
    res.status(500).json({ error: "Failed to fetch pages" });
  }
};
