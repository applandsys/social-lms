import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../../db";
import * as schema from "../../db/schema";

export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:8000/api/auth",
    trustedOrigins: [process.env.FRONTEND_URL || "http://localhost:3000"],
    database: drizzleAdapter(db, {
        provider: "pg",
        schema: {
            ...schema
        }
    }),
    emailAndPassword: {
        enabled: true,
    },
    user: {
        additionalFields: {
            nickname: {
                type: "string",
                required: false,
            },
            bio: { type: "string", required: false },
            work: { type: "string", required: false },
            education: { type: "string", required: false },
            currentCity: { type: "string", required: false },
            hometown: { type: "string", required: false },
            relationshipStatus: { type: "string", required: false },
            website: { type: "string", required: false },
            hobbies: { type: "string", required: false },
            interests: { type: "string", required: false },
            travel: { type: "string", required: false },
            phone: { type: "string", required: false },
            gender: { type: "string", required: false },
            birthday: { type: "string", required: false }
        }
    }
});
