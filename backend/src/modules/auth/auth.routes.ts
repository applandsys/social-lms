import { Router } from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth.service";

export const authRouter = Router();

// Better Auth automatically provides /sign-up and /sign-in endpoints
// We mount the Better Auth node handler to process all /api/auth requests
authRouter.use("/", toNodeHandler(auth));
