import { Request, Response } from "express";
import { db } from "../../db";
import { marketplacePost } from "../../db/schema";
import { auth } from "../auth/auth.service";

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
