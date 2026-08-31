import { Router } from "express";
import { getPosts, createPost, toggleLike, getComments, addComment } from "./post.controller";

export const postRouter = Router();

postRouter.get("/", getPosts);
postRouter.post("/", createPost);
postRouter.post("/:postId/like", toggleLike);
postRouter.get("/:postId/comments", getComments);
postRouter.post("/:postId/comments", addComment);
