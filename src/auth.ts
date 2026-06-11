import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { createUser, getUserFromDb } from "@/lib/user";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        let user = null

        const email = credentials?.email
        const password = credentials?.password

        if (typeof email !== "string" || typeof password !== "string") {
          throw new Error("Invalid credentials.")
        }

        // logic to verify if the user exists
        user = await getUserFromDb(email, password)

        if (!user) {
          // No user found, so this is their first attempt to login
          // Optionally, this is also the place you could do a user registration
          throw new Error("Invalid credentials.")
        }

        // return user object with their profile data
        return user
      },
    })],
})