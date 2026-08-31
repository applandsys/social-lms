import { Router } from "express";
import { getUserProfile, getUserPosts } from "./user.controller";

export const userRouter = Router();

userRouter.get("/:id", getUserProfile);
userRouter.get("/:id/posts", getUserPosts);
