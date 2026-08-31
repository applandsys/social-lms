import { Router } from "express";
import { createPage, getMyPages, getPageById } from "./page.controller";

const router = Router();

router.post("/", createPage);
router.get("/my-pages", getMyPages);
router.get("/:id", getPageById);

export default router;
