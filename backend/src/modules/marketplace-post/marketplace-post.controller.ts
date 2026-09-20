import { Request, Response } from "express";
import { db } from "../../db";
import { marketplacePost } from "../../db/schema";
import { auth } from "../auth/auth.service";
import { eq, desc } from "drizzle-orm";

export const createMarketplacePost = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const {
      categoryId,
      division,
      district,
      upazila,
      thana,
      area,
      images,
      title,
      details,
      videoUrl,
      condition,
      quality,
      price,
      offerPrice,
      offerReason,
      isNegotiable,
      sellerMode,
      pageId
    } = req.body;

    const newPost = await db.insert(marketplacePost).values({
      authorId: session.user.id,
      categoryId: categoryId || null,
      division,
      district,
      upazila,
      thana,
      area,
      images: images || [],
      title,
      details,
      videoUrl,
      condition,
      quality,
      price: parseInt(price, 10) || 0,
      offerPrice: offerPrice ? parseInt(offerPrice, 10) : null,
      offerReason,
      isNegotiable: isNegotiable === true || isNegotiable === "true",
      sellerMode: sellerMode || "once",
      pageId: sellerMode === "page" ? pageId : null,
    }).returning();

    res.status(201).json({ success: true, post: newPost[0] });
  } catch (error: any) {
    console.error("Error creating marketplace post:", error);
    res.status(500).json({ error: "Failed to create post", details: error.message });
  }
};

export const getPendingPosts = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    // In a real app we'd verify session.user.role === 'admin'
    const pendingPosts = await db.select()
      .from(marketplacePost)
      .where(eq(marketplacePost.status, 'pending'))
      .orderBy(desc(marketplacePost.createdAt));

    res.status(200).json({ success: true, posts: pendingPosts });
  } catch (error: any) {
    console.error("Error fetching pending posts:", error);
    res.status(500).json({ error: "Failed to fetch pending posts", details: error.message });
  }
};

export const approvePost = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const { id } = req.params;
    const updatedPost = await db.update(marketplacePost)
      .set({ status: 'active', updatedAt: new Date() })
      .where(eq(marketplacePost.id, id))
      .returning();

    if (!updatedPost.length) {
      return res.status(404).json({ error: "Post not found" });
    }

    res.status(200).json({ success: true, post: updatedPost[0] });
  } catch (error: any) {
    console.error("Error approving post:", error);
    res.status(500).json({ error: "Failed to approve post", details: error.message });
  }
};
