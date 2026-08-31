import { Request, Response } from "express";
import { db } from "../../db";
import { group, user } from "../../db/schema";
import { auth } from "../auth/auth.service";
import { desc, eq, count } from "drizzle-orm";

export const getGroupById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await db
      .select({
        id: group.id,
        name: group.name,
        category: group.category,
        shortDescription: group.shortDescription,
        banner: group.banner,
        creatorId: group.creatorId,
        createdAt: group.createdAt,
        creator: {
          id: user.id,
          name: user.name,
          image: user.image,
        },
      })
      .from(group)
      .leftJoin(user, eq(group.creatorId, user.id))
      .where(eq(group.id, id))
      .limit(1);

    if (result.length === 0) {
      return res.status(404).json({ error: "Group not found" });
    }

    res.json(result[0]);
  } catch (error) {
    console.error("Error fetching group:", error);
    res.status(500).json({ error: "Failed to fetch group" });
  }
};

export const createGroup = async (req: Request, res: Response) => {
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
    const existingGroups = await db.select({ value: count() }).from(group).where(eq(group.creatorId, session.user.id));
    const userGroupCount = existingGroups[0]?.value || 0;

    if (userGroupCount >= 5) {
      return res.status(400).json({ error: "Maximum limit of 5 groups reached" });
    }

    const [newGroup] = await db.insert(group).values({
      name,
      category,
      shortDescription,
      banner: banner || null,
      creatorId: session.user.id,
    }).returning();

    res.status(201).json(newGroup);
  } catch (error) {
    console.error("Error creating group:", error);
    res.status(500).json({ error: "Failed to create group" });
  }
};

export const getMyGroups = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const myGroups = await db
      .select({
        id: group.id,
        name: group.name,
        category: group.category,
        shortDescription: group.shortDescription,
        banner: group.banner,
        createdAt: group.createdAt,
      })
      .from(group)
      .where(eq(group.creatorId, session.user.id))
      .orderBy(desc(group.createdAt));

    res.json(myGroups);
  } catch (error) {
    console.error("Error fetching groups:", error);
    res.status(500).json({ error: "Failed to fetch groups" });
  }
};

export const getAllGroups = async (req: Request, res: Response) => {
  try {
    const allGroups = await db
      .select({
        id: group.id,
        name: group.name,
        category: group.category,
        shortDescription: group.shortDescription,
        banner: group.banner,
        createdAt: group.createdAt,
      })
      .from(group)
      .orderBy(desc(group.createdAt));

    res.json(allGroups);
  } catch (error) {
    console.error("Error fetching all groups:", error);
    res.status(500).json({ error: "Failed to fetch all groups" });
  }
};
