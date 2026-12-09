/**
 * functions/_lib/admin-guard.ts
 *
 * Shared gate for every admin-only API endpoint.
 *
 * Callers must send `Authorization: Bearer <ADMIN_TOKEN>`. The token is handed
 * out by POST /api/admin/verify after the owner password is checked, and is
 * kept in sessionStorage by the browser — it is never part of the bundle.
 *
 * Returns null when the request is authorized; otherwise a ready-to-return
 * Response (500 when the gate is not configured, 403 for a missing / wrong
 * token). Endpoints call it as the very first thing in the handler, before any
 * Supabase query runs.
 */

import { jsonResponse } from "./cors";

export interface AdminEnv {
  /** Shared secret expected in the Authorization header. */
  ADMIN_TOKEN?: string;
  /** Optional CORS allowlist (see _lib/cors.ts). */
  ALLOWED_ORIGINS?: string;
}

/**
 * Compare two strings without short-circuiting on the first difference, so the
 * comparison time does not depend on how much of the token matched.
 */
function safeEqual(a: string, b: string): boolean {
  const length = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < length; i++) {
    diff |= (a.charCodeAt(i) | 0) ^ (b.charCodeAt(i) | 0);
  }
  return diff === 0;
}

export function requireAdmin(context: { request: Request; env: AdminEnv }): Response | null {
  const { request, env } = context;

  const token = env.ADMIN_TOKEN;
  if (!token) {
    return jsonResponse(
      { error: "admin gate not configured" },
      { status: 500, request, env }
    );
  }

  const header = request.headers.get("Authorization") ?? "";
  const provided = header.startsWith("Bearer ") ? header.slice("Bearer ".length).trim() : "";

  if (!provided || !safeEqual(provided, token)) {
    return jsonResponse({ error: "Unauthorized" }, { status: 403, request, env });
  }

  return null;
}
