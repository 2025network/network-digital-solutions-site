import { cookies } from "next/headers";
import { createHash } from "crypto";

export const ADMIN_COOKIE_NAME = "nds_admin_auth";

export function hasAdminCredentials() {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD);
}

export function isValidAdminLogin(username: string, password: string) {
  return (
    hasAdminCredentials() &&
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
  );
}

export function createAdminAuthToken() {
  const username = process.env.ADMIN_USERNAME || "";
  const password = process.env.ADMIN_PASSWORD || "";

  if (!username || !password) {
    return "";
  }

  return createHash("sha256").update(`${username}:${password}`).digest("hex");
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const expected = createAdminAuthToken();
  const value = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  return Boolean(expected && value === expected);
}
