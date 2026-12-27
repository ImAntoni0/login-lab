import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { db } from "../src/lib/db/client.ts";
import {
  account,
  session,
  user,
} from "../src/lib/db/schema/auth.ts";
import { hashPassword } from "../src/modules/auth/password.ts";

const resetPasswordSchema = z.object({
  LOGIN_LAB_RESET_EMAIL: z.email(),
  LOGIN_LAB_RESET_PASSWORD: z.string().min(8).max(128),
});

const parsedInput = resetPasswordSchema.safeParse({
  LOGIN_LAB_RESET_EMAIL: process.env.LOGIN_LAB_RESET_EMAIL,
  LOGIN_LAB_RESET_PASSWORD: process.env.LOGIN_LAB_RESET_PASSWORD,
});

if (!parsedInput.success) {
  throw new Error(
    "Configura LOGIN_LAB_RESET_EMAIL y LOGIN_LAB_RESET_PASSWORD en .env.",
  );
}

const email = parsedInput.data.LOGIN_LAB_RESET_EMAIL.toLowerCase();
const passwordHash = await hashPassword(
  parsedInput.data.LOGIN_LAB_RESET_PASSWORD,
);

await db.transaction(async (transaction) => {
  const users = await transaction
    .select({ id: user.id })
    .from(user)
    .where(eq(user.email, email))
    .limit(1);

  const existingUser = users[0];

  if (!existingUser) {
    throw new Error(`No existe un usuario con el correo ${email}.`);
  }

  const accounts = await transaction
    .select({ id: account.id })
    .from(account)
    .where(
      and(
        eq(account.userId, existingUser.id),
        eq(account.providerId, "credential"),
      ),
    )
    .limit(1);

  const credentialAccount = accounts[0];

  if (!credentialAccount) {
    throw new Error(
      `El usuario ${email} no tiene una cuenta de credenciales.`,
    );
  }

  await transaction
    .update(account)
    .set({
      password: passwordHash,
      updatedAt: new Date(),
    })
    .where(eq(account.id, credentialAccount.id));

  await transaction.delete(session).where(eq(session.userId, existingUser.id));
});

console.log(`Contraseña restablecida para ${email}.`);
console.log("Todas las sesiones anteriores fueron invalidadas.");
