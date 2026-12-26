import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";

import { env } from "@/lib/env";

const sql = postgres(env.DATABASE_URL);

export const db = drizzle(sql);
