import { z } from "zod";

const environmentSchema = z.object({
  DATABASE_URL: z.url(),
  BETTER_AUTH_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().min(32),
});

const parsedEnvironment = environmentSchema.safeParse({
  DATABASE_URL: process.env.DATABASE_URL,
  BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
  BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
});

if (!parsedEnvironment.success) {
  throw new Error(
    `Variables de entorno inválidas:\n${parsedEnvironment.error.message}`,
  );
}

export const env = parsedEnvironment.data;
