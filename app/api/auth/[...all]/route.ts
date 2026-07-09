import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth"; // Assuming authOptions are defined in lib/auth.ts

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
