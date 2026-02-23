"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    const supabase = createSupabaseBrowserClient();

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setLoading(false);
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-8 rounded-3xl border border-stroke bg-surface p-8 text-center shadow-[var(--shadow)]">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
          Word Toronto
        </p>
        <h1 className="text-3xl font-semibold text-foreground">Welcome back</h1>
        <p className="text-sm text-muted">
          Sign in with Google to access your devotional plans and reminders.
        </p>
      </div>
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={loading}
        className="flex items-center justify-center gap-3 rounded-2xl bg-foreground px-6 py-4 text-sm font-semibold text-background transition hover:opacity-90 disabled:cursor-not-allowed"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-foreground">
          G
        </span>
        {loading ? "Redirecting..." : "Continue with Google"}
      </button>
      <p className="text-xs text-muted">
        By signing in, you agree to use the app responsibly and respectfully.
      </p>
    </div>
  );
}
