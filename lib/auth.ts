import type { UserRole } from "@/lib/types";

export const ADMIN_CREDENTIAL = "admin123";
export const CITIZEN_CREDENTIAL = "masyarakat123";

export const SESSION_COOKIE = "recyclehub-session-role";

export function getLoginRole(username: string, password: string): UserRole | null {
  if (username === ADMIN_CREDENTIAL && password === ADMIN_CREDENTIAL) {
    return "admin";
  }

  if (username === CITIZEN_CREDENTIAL && password === CITIZEN_CREDENTIAL) {
    return "masyarakat";
  }

  return null;
}
