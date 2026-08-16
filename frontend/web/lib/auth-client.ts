import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_PATH, // the base url of your auth server
    fetchOptions: {
        credentials: "include"
    }
})

export const { signIn, signUp, signOut, useSession } = authClient;
