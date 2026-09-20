import { Router } from "express";
import { createMarketplacePost, getPendingPosts, approvePost } from "./marketplace-post.controller";

export const marketplacePostRouter = Router();

marketplacePostRouter.post("/", createMarketplacePost);
marketplacePostRouter.get("/admin/pending", getPendingPosts);
marketplacePostRouter.patch("/admin/:id/approve", approvePost);
