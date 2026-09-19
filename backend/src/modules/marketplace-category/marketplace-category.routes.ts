import { Router } from "express";
import { 
  getAllMarketplaceCategories, 
  createMarketplaceCategory, 
  updateMarketplaceCategory, 
  deleteMarketplaceCategory 
} from "./marketplace-category.controller";
import { auth } from "../auth/auth.service";
import { toNodeHandler } from "better-auth/node";

const router = Router();

// Public routes
router.get("/", getAllMarketplaceCategories);

// Protected Admin routes (For now just requires being logged in, 
// ideally should check if user is admin)
const requireAuth = async (req: any, res: any, next: any) => {
  const session = await auth.api.getSession({ headers: req.headers as any });
  if (!session || !session.user) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
};

router.post("/", requireAuth, createMarketplaceCategory);
router.put("/:id", requireAuth, updateMarketplaceCategory);
router.delete("/:id", requireAuth, deleteMarketplaceCategory);

export default router;
