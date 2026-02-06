import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "../database/dbClient";
import { serverEnv } from "../env/serverEnv";
import { nextCookies } from "better-auth/next-js";
import { hashPasswordFunction, verifyPasswordFunction } from "./argon2";
import { ac, admin, user } from "./permissions";
import { admin as adminPlugin } from "better-auth/plugins";

export const auth = betterAuth({
  secret: serverEnv.BETTER_AUTH_SECRET,
  database: prismaAdapter(prisma, {
    provider: "sqlite", // or "mysql", "postgresql", ...etc
  }),

  plugins: [
    nextCookies(),
    adminPlugin({
      ac,
      roles: {
        admin,
        user,
      },
    }),
  ],

  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    requireEmailVerification: false,
    password: {
      hash: hashPasswordFunction,
      verify: verifyPasswordFunction,
    },
  },
  advanced: {
    cookiePrefix: "jp",
    database: {
      generateId: false,
    },
  },
});
