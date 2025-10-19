import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role?: "learner" | "mentor" | "admin";
    } & DefaultSession["user"];
  }
}
