import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../../db";
import * as schema from "../../db/schema";
import { eq, sql } from "drizzle-orm";

export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:8000/api/auth",
    trustedOrigins: [
        process.env.FRONTEND_URL || "http://localhost:3000",
        process.env.FRONTEND_ADMIN_URL || "http://localhost:3001",
        "https://ogobd.com",
        "https://www.ogobd.com",
        "https://admin.ogobd.com"
    ],
    database: drizzleAdapter(db, {
        provider: "pg",
        schema: {
            ...schema
        }
    }),
    databaseHooks: {
        user: {
            create: {
                after: async (user) => {
                    await db.update(schema.user).set({ points: sql`${schema.user.points} + 5` }).where(eq(schema.user.id, user.id));
                }
            }
        },
        session: {
            create: {
                after: async (session) => {
                    await db.update(schema.user).set({ points: sql`${schema.user.points} + 5` }).where(eq(schema.user.id, session.userId));
                }
            }
        }
    },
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
            birthday: { type: "string", required: false },
            points: { type: "number", required: false, defaultValue: 0 },
            role: { type: "string", required: false, defaultValue: "student" },
            teacherSubjects: { type: "string", required: false },
            teacherClasses: { type: "string", required: false },
            teacherExperience: { type: "string", required: false },
            teacherRank: { type: "number", required: false },
            isVerifiedTeacher: { type: "boolean", required: false, defaultValue: false }
        }
    }
});
