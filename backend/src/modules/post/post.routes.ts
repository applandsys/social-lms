import { Router } from "express";
import { getPosts, createPost } from "./post.controller";

export const postRouter = Router();

postRouter.get("/", getPosts);
postRouter.post("/", createPost);
