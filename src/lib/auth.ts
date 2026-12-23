import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/lib/prisma"; // your existing Prisma client singleton

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "mysql" }),
  emailAndPassword: {
    enabled: true,
  },
  // No social providers, no public sign-up UI — we'll gate sign-up at the route level per CLAUDE.md §5
});