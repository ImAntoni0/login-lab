import { argon2id, hash, verify } from "argon2";

const ARGON2_OPTIONS = {
  type: argon2id as 2,
  memoryCost: 19_456,
  timeCost: 2,
  parallelism: 1,
};

export function hashPassword(password: string): Promise<string> {
  return hash(password, ARGON2_OPTIONS);
}

export function verifyPassword(
  password: string,
  encodedHash: string,
): Promise<boolean> {
  return verify(encodedHash, password);
}
