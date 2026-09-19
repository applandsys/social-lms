import { Request, Response } from "express";
import { db } from "../../db";
import { marketplaceCategory } from "../../db/schema";
import { desc, eq } from "drizzle-orm";

export const getAllMarketplaceCategories = async (req: Request, res: Response) => {
  try {
    const categories = await db.select().from(marketplaceCategory).orderBy(desc(marketplaceCategory.createdAt));
    res.json(categories);
  } catch (error) {
    console.error("Error fetching marketplace categories:", error);
    res.status(500).json({ error: "Failed to fetch marketplace categories" });
  }
};

export const createMarketplaceCategory = async (req: Request, res: Response) => {
  try {
    const { name, description, icon } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }

    const [newCat] = await db.insert(marketplaceCategory).values({
      name,
      description: description || null,
      icon: icon || null,
    }).returning();

    res.status(201).json(newCat);
  } catch (error) {
    console.error("Error creating marketplace category:", error);
    res.status(500).json({ error: "Failed to create marketplace category" });
  }
};

export const updateMarketplaceCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, icon } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }

    const [updatedCat] = await db.update(marketplaceCategory).set({
      name,
      description: description || null,
      icon: icon || null,
      updatedAt: new Date()
    }).where(eq(marketplaceCategory.id, id)).returning();

    if (!updatedCat) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.json(updatedCat);
  } catch (error) {
    console.error("Error updating marketplace category:", error);
    res.status(500).json({ error: "Failed to update marketplace category" });
  }
};

export const deleteMarketplaceCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const [deletedCat] = await db.delete(marketplaceCategory).where(eq(marketplaceCategory.id, id)).returning();
    
    if (!deletedCat) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.json({ message: "Category deleted successfully", id });
  } catch (error) {
    console.error("Error deleting marketplace category:", error);
    res.status(500).json({ error: "Failed to delete marketplace category" });
  }
};
