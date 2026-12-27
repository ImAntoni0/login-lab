import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { betterAuth } from "better-auth/minimal";

import { db } from "@/lib/db/client";
import { authSchema } from "@/lib/db/schema/auth";
import { env } from "@/lib/env";
import {
  hashPassword,
  verifyPassword,
} from "@/modules/auth/password";

export const auth = betterAuth({
  appName: "login-lab",
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,

  database: drizzleAdapter(db, {
    provider: "pg",
    schema: authSchema,
  }),

  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    password: {
      hash: hashPassword,
      verify: ({ hash, password }) =>
        verifyPassword(password, hash),
    },
  },

  session: {
    expiresIn: 60 * 60 * 24 * 7,
    disableSessionRefresh: true,
  },

  rateLimit: {
    enabled: true,
    storage: "memory",
    window: 10,
    max: 100,
    customRules: {
      "/sign-in/email": {
        window: 10,
        max: 3,
      },
    },
  },

  telemetry: {
    enabled: false,
  },
});
