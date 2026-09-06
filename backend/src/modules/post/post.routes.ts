import { Router } from "express";
import { getPosts, createPost, toggleLike, getComments, addComment, toggleSavePost, getSavedPosts } from "./post.controller";

export const postRouter = Router();

postRouter.get("/saved", getSavedPosts);
postRouter.get("/", getPosts);
postRouter.post("/", createPost);
postRouter.post("/:postId/save", toggleSavePost);
postRouter.post("/:postId/like", toggleLike);
postRouter.get("/:postId/comments", getComments);
postRouter.post("/:postId/comments", addComment);
