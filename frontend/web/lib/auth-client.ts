import { API_URL } from './config';
import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
    baseURL: `${API_URL}/auth`, // the base url of your auth server
    fetchOptions: {
        credentials: "include"
    }
})

export const { signIn, signUp, signOut, useSession } = authClient;
