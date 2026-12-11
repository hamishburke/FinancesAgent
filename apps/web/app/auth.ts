import type { NextAuthOptions } from "next-auth";
import type { Adapter } from "next-auth/adapters";
import GitHub from "next-auth/providers/github";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "./lib/prisma";
import { migrateLegacyDataToUser } from "./lib/user-provisioning";
import { isAllowedGithubAccount } from "./lib/allowed-users";

const configuredSecret = process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET;

if (!configuredSecret && process.env.NODE_ENV === "production") {
  throw new Error("NEXTAUTH_SECRET (or AUTH_SECRET) must be set in production.");
}

const resolvedSecret = configuredSecret ?? "development-only-secret";

const adapter: Adapter = PrismaAdapter(prisma);

export const authOptions: NextAuthOptions = {
  adapter,
  providers: [
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID ?? "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET ?? ""
    })
  ],
  secret: resolvedSecret,
  useSecureCookies: process.env.NODE_ENV === "production",
  callbacks: {
    async signIn({ account }) {
      // Refuse any GitHub account that isn't allow-listed, before a user row exists.
      return isAllowedGithubAccount(account?.provider, account?.providerAccountId);
    },
    async session({ session, user }) {
      if (!user) return session;
      // Also drop sessions made before the allow-list existed.
      const accounts = await prisma.account.findMany({
        where: { userId: user.id },
        select: { provider: true, providerAccountId: true }
      });
      const allowed = accounts.some((a) => isAllowedGithubAccount(a.provider, a.providerAccountId));
      if (!allowed) return { ...session, user: undefined };
      if (session.user) {
        session.user.id = user.id;
      }
      return session;
    }
  },
  events: {
    async signIn({ user }) {
      if (!user?.id) return;
      await migrateLegacyDataToUser(user.id);
    }
  }
};
