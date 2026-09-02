import { Router } from "express";
import { createGroup, getMyGroups, getGroupById, getAllGroups, joinGroup, getGroupMembership, getGroupPosts, getJoinedGroups, getGroupMembers } from "./group.controller";

const router = Router();

router.get("/all", getAllGroups);
router.post("/", createGroup);
router.get("/my-groups", getMyGroups);
router.get("/joined-groups", getJoinedGroups);
router.get("/:id", getGroupById);
router.post("/:id/join", joinGroup);
router.get("/:id/membership", getGroupMembership);
router.get("/:id/members", getGroupMembers);
router.get("/:id/posts", getGroupPosts);

export default router;
