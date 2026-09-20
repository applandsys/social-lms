import { Router } from "express";
import { createMarketplacePost } from "./marketplace-post.controller";

export const marketplacePostRouter = Router();

marketplacePostRouter.post("/", createMarketplacePost);
