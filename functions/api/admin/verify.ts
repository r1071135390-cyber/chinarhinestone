/**
 * functions/api/admin/verify.ts
 *
 * POST /api/admin/verify  — body { password } → { ok: true, token }
 * GET  /api/admin/verify  — Bearer token → { ok: true, email, role }
 *
 * The owner password lives only in the server environment (OWNER_PASSWORD);
 * the browser never sees it. A successful POST hands back the ADMIN_TOKEN,
 * which the admin UI stores in sessionStorage and sends as
 * `Authorization: Bearer <token>` on every admin API call.
 *
 * When OWNER_PASSWORD is stored as a 64-character hex digest, the submitted
 * password is hashed with SHA-256 before the comparison — so the plaintext
 * password does not have to be kept on the server.
 *
 * The GET lets a reloaded admin tab re-validate a stored token without ever
 * leaking the token back to the caller.
 */

import { jsonResponse } from "../../_lib/cors";
import { requireAdmin } from "../../_lib/admin-guard";
import { PagesFunction } from "../../_lib/pages-function";

interface VerifyEnv {
  ADMIN_TOKEN?: string;
  OWNER_PASSWORD?: string;
  ALLOWED_ORIGINS?: string;
}

const HEX_64 = /^[0-9a-f]{64}$/i;

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const onRequestPost: PagesFunction<VerifyEnv> = async (context) => {
  const env = context.env;

  if (!env.OWNER_PASSWORD || !env.ADMIN_TOKEN) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Admin login is not configured on this deployment. Set OWNER_PASSWORD and ADMIN_TOKEN in the Cloudflare Pages environment variables.",
      },
      { status: 503, request: context.request, env }
    );
  }

  let body: { password?: string };
  try {
    body = (await context.request.json()) as { password?: string };
  } catch {
    return jsonResponse(
      { ok: false, error: "Invalid JSON body" },
      { status: 400, request: context.request, env }
    );
  }

  const submitted = typeof body.password === "string" ? body.password : "";

  // A 64-char hex OWNER_PASSWORD is a SHA-256 digest of the real password.
  const expected = HEX_64.test(env.OWNER_PASSWORD)
    ? await sha256Hex(submitted)
    : submitted;
  const target = HEX_64.test(env.OWNER_PASSWORD)
    ? env.OWNER_PASSWORD.toLowerCase()
    : env.OWNER_PASSWORD;

  if (expected !== target) {
    return jsonResponse(
      { ok: false, error: "Wrong password" },
      { status: 401, request: context.request, env }
    );
  }

  return jsonResponse(
    { ok: true, token: env.ADMIN_TOKEN },
    { status: 200, request: context.request, env }
  );
};

export const onRequestGet: PagesFunction<VerifyEnv> = async (context) => {
  const env = context.env;

  // Same gate as every admin endpoint — 500 when ADMIN_TOKEN is unset, 403 for
  // a missing / wrong token. The token itself is never echoed back.
  const guard = requireAdmin(context);
  if (guard) return guard;

  return jsonResponse(
    { ok: true, email: "owner", role: "owner" },
    { status: 200, request: context.request, env }
  );
};
