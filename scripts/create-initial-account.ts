import { randomUUID } from "node:crypto";

import { z } from "zod";

import { db } from "../src/lib/db/client.ts";
import { account, user } from "../src/lib/db/schema/auth.ts";
import { hashPassword } from "../src/modules/auth/password.ts";

const initialAccountSchema = z.object({
  LOGIN_LAB_INITIAL_EMAIL: z.email(),
  LOGIN_LAB_INITIAL_PASSWORD: z.string().min(8).max(128),
  LOGIN_LAB_INITIAL_NAME: z.string().trim().min(1).max(100),
});

const parsedInput = initialAccountSchema.safeParse({
  LOGIN_LAB_INITIAL_EMAIL: process.env.LOGIN_LAB_INITIAL_EMAIL,
  LOGIN_LAB_INITIAL_PASSWORD: process.env.LOGIN_LAB_INITIAL_PASSWORD,
  LOGIN_LAB_INITIAL_NAME: process.env.LOGIN_LAB_INITIAL_NAME,
});

if (!parsedInput.success) {
  throw new Error(
    "Configura LOGIN_LAB_INITIAL_EMAIL, LOGIN_LAB_INITIAL_PASSWORD y " +
      "LOGIN_LAB_INITIAL_NAME en .env antes de ejecutar este script.",
  );
}

const {
  LOGIN_LAB_INITIAL_EMAIL,
  LOGIN_LAB_INITIAL_PASSWORD,
  LOGIN_LAB_INITIAL_NAME,
} = parsedInput.data;

const normalizedEmail = LOGIN_LAB_INITIAL_EMAIL.toLowerCase();
const now = new Date();
const userId = randomUUID();

await db.transaction(async (transaction) => {
  const existingUsers = await transaction
    .select({ id: user.id })
    .from(user)
    .limit(1);

  if (existingUsers.length > 0) {
    throw new Error(
      "La cuenta inicial no se creó porque ya existe al menos un usuario.",
    );
  }

  await transaction.insert(user).values({
    id: userId,
    name: LOGIN_LAB_INITIAL_NAME,
    email: normalizedEmail,
    emailVerified: true,
    createdAt: now,
    updatedAt: now,
  });

  await transaction.insert(account).values({
    id: randomUUID(),
    accountId: userId,
    providerId: "credential",
    userId,
    password: await hashPassword(LOGIN_LAB_INITIAL_PASSWORD),
    createdAt: now,
    updatedAt: now,
  });
});

console.log(`Cuenta inicial creada para ${normalizedEmail}.`);
