"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db/client";
import { account, session } from "@/lib/db/schema/auth";
import { hashPassword, verifyPassword } from "@/modules/auth/password";

const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "Introduce tu contraseña actual."),
    newPassword: z
      .string()
      .min(8, "La nueva contraseña debe tener al menos 8 caracteres.")
      .max(128, "La nueva contraseña no puede superar los 128 caracteres."),
    confirmPassword: z
      .string()
      .min(1, "Confirma tu nueva contraseña."),
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    message: "Las contraseñas nuevas no coinciden.",
    path: ["confirmPassword"],
  });

export type ChangePasswordState = {
  errors?: {
    currentPassword?: string[];
    newPassword?: string[];
    confirmPassword?: string[];
  };
  message?: string;
};

export async function changePasswordAction(
  _previousState: ChangePasswordState,
  formData: FormData,
): Promise<ChangePasswordState> {
  const parsedInput = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsedInput.success) {
    return {
      errors: parsedInput.error.flatten().fieldErrors,
    };
  }

  const requestHeaders = await headers();
  const currentSession = await auth.api.getSession({
    headers: requestHeaders,
  });

  if (!currentSession) {
    return {
      message: "Tu sesión ha expirado. Inicia sesión de nuevo.",
    };
  }

  const credentialAccounts = await db
    .select({
      id: account.id,
      password: account.password,
    })
    .from(account)
    .where(
      and(
        eq(account.userId, currentSession.user.id),
        eq(account.providerId, "credential"),
      ),
    )
    .limit(1);

  const credentialAccount = credentialAccounts[0];

  if (
    !credentialAccount?.password ||
    !(await verifyPassword(
      parsedInput.data.currentPassword,
      credentialAccount.password,
    ))
  ) {
    return {
      message:
        "No se pudo cambiar la contraseña. Comprueba la contraseña actual e inténtalo de nuevo.",
    };
  }

  try {
    const newPasswordHash = await hashPassword(parsedInput.data.newPassword);

    await db.transaction(async (transaction) => {
      await transaction
        .update(account)
        .set({
          password: newPasswordHash,
          updatedAt: new Date(),
        })
        .where(eq(account.id, credentialAccount.id));

      await transaction
        .delete(session)
        .where(eq(session.userId, currentSession.user.id));
    });
  } catch {
    return {
      message:
        "No se pudo cambiar la contraseña. Inténtalo de nuevo más tarde.",
    };
  }

  redirect("/login?passwordChanged=1");
}
