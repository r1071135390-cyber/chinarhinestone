"use client";

import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { clearAdminToken, getAdminToken, setAdminToken } from "@/lib/admin-fetch";

// The owner password is never part of the bundle. It is checked server-side
// by POST /api/admin/verify, which returns the ADMIN_TOKEN only on a match;
// that token is what authenticates the admin API calls.

const SESSION_KEY = "pi_admin_session";

function isUnlocked() {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(SESSION_KEY) === "1";
}

function lock() {
  sessionStorage.removeItem(SESSION_KEY);
  clearAdminToken();
}

function unlock() {
  sessionStorage.setItem(SESSION_KEY, "1");
}

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (!isUnlocked()) {
        setChecking(false);
        return;
      }

      const token = getAdminToken();
      if (!token) {
        lock();
        setChecking(false);
        return;
      }

      try {
        // Re-validate the stored token so a stale / rotated one re-locks the
        // portal instead of leaving the admin screens half-open.
        const res = await fetch("/api/admin/verify", {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        if (cancelled) return;
        if (!res.ok) {
          lock();
        } else {
          setUnlocked(true);
        }
      } catch {
        // Server unreachable — keep the tab unlocked; individual API calls
        // surface their own errors.
        if (!cancelled) setUnlocked(true);
      } finally {
        if (!cancelled) setChecking(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.status === 401) {
        setError("Incorrect password. Try again.");
        setPassword("");
        return;
      }

      if (!res.ok) {
        setError("Cannot reach the server. Please try again.");
        return;
      }

      const data = (await res.json()) as { ok?: boolean; token?: string };
      if (!data.ok || !data.token) {
        setError("Cannot reach the server. Please try again.");
        return;
      }

      setAdminToken(data.token);
      unlock();
      setUnlocked(true);
      setPassword("");
    } catch {
      setError("Cannot reach the server. Please try again.");
    }
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center">
        <div className="text-base font-bold uppercase tracking-widest text-black/50">
          Loading…
        </div>
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="border-2 border-black bg-white p-8">
            <div className="mb-6 flex flex-col items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center bg-[#0a0a0a]">
                <Lock className="h-7 w-7 text-white" />
              </div>
              <h1 className="text-xl font-black uppercase tracking-tight">Admin Access</h1>
              <p className="text-center text-sm text-black/50">
                Enter the owner password to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(null);
                  }}
                  placeholder="Password"
                  autoFocus
                  className={`w-full border-2 bg-white px-4 py-3 text-base text-black outline-none transition-colors focus:border-[#ff4d00] ${
                    error ? "border-red-600" : "border-black/20"
                  }`}
                />
                {error && (
                  <p className="mt-2 text-sm font-bold text-red-600">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full border-2 border-black bg-[#0a0a0a] py-3 text-sm font-black uppercase tracking-wider text-white transition-colors hover:bg-[#ff4d00] hover:border-[#ff4d00]"
              >
                Unlock
              </button>
            </form>
          </div>

          <p className="mt-4 text-center text-xs text-black/30">
            chinarhinestone.com — Internal Sales Portal
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
