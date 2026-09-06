import { Router } from "express";
import { getUserProfile, getUserPosts, getAllUsers, getUserStats, updateUserProfile } from "./user.controller";

export const userRouter = Router();

userRouter.get("/", getAllUsers);
userRouter.get("/:id", getUserProfile);
userRouter.get("/:id/stats", getUserStats);
userRouter.get("/:id/posts", getUserPosts);
userRouter.put("/:id", updateUserProfile);
