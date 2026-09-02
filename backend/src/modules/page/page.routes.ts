import { Router } from "express";
import { createPage, getMyPages, getPageById, getAllPages, toggleLikePage } from "./page.controller";

const router = Router();

router.get("/all", getAllPages);
router.post("/", createPage);
router.get("/my-pages", getMyPages);
router.get("/:id", getPageById);
router.post("/:id/like", toggleLikePage);

export default router;
