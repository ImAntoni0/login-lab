"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/lib/auth";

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

  try {
    await auth.api.changePassword({
      body: {
        currentPassword: parsedInput.data.currentPassword,
        newPassword: parsedInput.data.newPassword,
        revokeOtherSessions: true,
      },
      headers: requestHeaders,
    });

    await auth.api.revokeSessions({
      headers: requestHeaders,
    });
  } catch {
    return {
      message:
        "No se pudo cambiar la contraseña. Comprueba la contraseña actual e inténtalo de nuevo.",
    };
  }

  redirect("/login?passwordChanged=1");
}
