import { NextAuthOptions, getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        // This is a placeholder for demonstration purposes.
        // In a real application, you would query your database to validate credentials.
        if (credentials?.username === "user" && credentials?.password === "password") {
          const user = { id: "1", name: "Test User", email: "test@example.com" };
          return user;
        } else {
          // Return null if user cannot be signed in
          return null;
        }
      }
    })
  ],
  // Optional: Define custom pages for sign-in, sign-out, error, etc.
  pages: {
    signIn: "/login", // Redirects to this page for sign-in
    // error: '/auth/error', // Error code passed in query string as ?error=
    // signOut: '/auth/signout',
  },
  // Session strategy. "jwt" is recommended for stateless applications.
  session: {
    strategy: "jwt",
  },
  // JWT configuration. Make sure to set NEXTAUTH_JWT_SECRET in your environment variables.
  jwt: {
    secret: process.env.NEXTAUTH_JWT_SECRET || "super-secret-jwt-key-development", // **IMPORTANT: Use a strong, random key in production**
  },
  // Secret for NextAuth. Make sure to set NEXTAUTH_SECRET in your environment variables.
  secret: process.env.NEXTAUTH_SECRET || "super-secret-auth-key-development", // **IMPORTANT: Use a strong, random key in production**
};

export function getAuthSession() {
  return getServerSession(authOptions);
}
