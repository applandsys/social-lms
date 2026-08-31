import { Router } from "express";
import { createGroup, getMyGroups, getGroupById, getAllGroups } from "./group.controller";

const router = Router();

router.get("/all", getAllGroups);
router.post("/", createGroup);
router.get("/my-groups", getMyGroups);
router.get("/:id", getGroupById);

export default router;
