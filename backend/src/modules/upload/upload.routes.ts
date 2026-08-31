import { Router } from "express";
import multer from "multer";
import { uploadImage } from "./upload.controller";

const upload = multer({ storage: multer.memoryStorage() });
export const uploadRouter = Router();

uploadRouter.post("/image", upload.single("file"), uploadImage);
