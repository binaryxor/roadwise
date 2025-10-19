import { PrismaAdapter } from "@next-auth/prisma-adapter";
import type { NextAuthOptions } from "next-auth";
import EmailProvider from "next-auth/providers/email";
import GitHubProvider from "next-auth/providers/github";
import nodemailer from "nodemailer";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    EmailProvider({
      server: process.env.EMAIL_SERVER || "",
      from: process.env.EMAIL_FROM || "no-reply@learnflow.local",
      async sendVerificationRequest({ identifier, url, provider }) {
        const transport = process.env.EMAIL_SERVER
          ? nodemailer.createTransport(provider.server as any)
          : nodemailer.createTransport({ jsonTransport: true } as any);

        const result = await transport.sendMail({
          to: identifier,
          from: provider.from,
          subject: "Sign in to LearnFlow",
          text: `Sign in link: ${url}`,
          html: `<p>Sign in to <strong>LearnFlow</strong></p><p><a href="${url}">Click here to sign in</a></p>`,
        });
        if (!process.env.EMAIL_SERVER) {
          // eslint-disable-next-line no-console
          console.log("Dev email link:", (result as any)?.message || url);
        }
      },
    }),
    ...(process.env.GITHUB_ID && process.env.GITHUB_SECRET
      ? [
          GitHubProvider({
            clientId: process.env.GITHUB_ID!,
            clientSecret: process.env.GITHUB_SECRET!,
          }),
        ]
      : []),
  ],
  callbacks: {
    async session({ session, token }) {
      if (token?.sub) {
        // @ts-expect-error augment at runtime
        session.user.id = token.sub;
      }
      return session;
    },
  },
};
