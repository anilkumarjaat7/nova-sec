import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins/admin";
import { jwt } from "better-auth/plugins/jwt";
import { prisma } from "@/lib/prisma";
import { authEmailTemplate, sendMail } from "@/lib/mail";
import { betterAuthRoles } from "@/lib/auth/permissions";

export const auth = betterAuth({
  appName: "Nova Worldwide",
  baseURL:
    process.env.BETTER_AUTH_URL ||
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
    "http://localhost:3000",
  secret:
    process.env.BETTER_AUTH_SECRET ||
    "nova-local-build-secret-change-before-production-32-bytes",
  database: prismaAdapter(prisma, {
    provider: "postgresql",
    transaction: true,
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    minPasswordLength: 8,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      await sendMail({
        to: user.email,
        subject: "Reset your Nova password",
        html: authEmailTemplate(
          "Reset your password",
          "Use this secure link to choose a new password for your Nova account.",
          url,
        ),
      });
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendMail({
        to: user.email,
        subject: "Verify your Nova account",
        html: authEmailTemplate(
          "Verify your email",
          "Confirm your email address to activate your workspace and dashboard access.",
          url,
        ),
      });
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5,
    },
  },
  plugins: [
    jwt(),
    admin({
      defaultRole: "SELLER",
      adminRoles: ["ADMIN"],
      roles: betterAuthRoles,
      bannedUserMessage:
        "Your account has been suspended. Contact the Nova operations team.",
    }),
    nextCookies(),
  ],
});

export type AuthSession = typeof auth.$Infer.Session;
