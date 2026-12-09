"use client";

/**
 * lib/admin-fetch.ts
 *
 * Client-side token store for the admin screens.
 *
 * The ADMIN_TOKEN is handed out by POST /api/admin/verify once the owner
 * password checks out, kept in sessionStorage (cleared when the tab closes)
 * and attached to every admin API call as `Authorization: Bearer <token>`.
 *
 * A 403 means the token is missing or no longer valid (e.g. rotated on the
 * server), so it is cleared and the page reloads — AdminGuard then re-locks
 * instead of leaving the admin screens in a broken half-open state.
 */

const TOKEN_KEY = "pi_admin_token";

export function getAdminToken(): string {
  if (typeof window === "undefined") return "";
  return sessionStorage.getItem(TOKEN_KEY) ?? "";
}

export function setAdminToken(token: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(TOKEN_KEY);
}

export async function adminFetch(
  input: RequestInfo | URL,
  init: RequestInit = {}
): Promise<Response> {
  const token = getAdminToken();
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(input, { ...init, headers });

  if (res.status === 403) {
    clearAdminToken();
    if (typeof window !== "undefined") window.location.reload();
  }

  return res;
}
