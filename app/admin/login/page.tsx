"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Incorrect password.");
      return;
    }
    router.push(params.get("next") ?? "/admin");
    router.refresh();
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)" }}>
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: 360,
          padding: 32,
          background: "var(--surface)",
          border: "1px solid var(--surface-line)",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <h1 style={{ fontFamily: "var(--font-display), serif", fontStyle: "italic", fontSize: 28 }}>
          Admin
        </h1>
        <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, color: "var(--ink-soft)" }}>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            required
            style={{
              padding: "10px 12px",
              border: "1px solid var(--surface-line)",
              background: "var(--bg)",
              color: "var(--ink)",
              fontSize: 16,
            }}
          />
        </label>
        {error && <p style={{ color: "var(--blush-deep, #a33)", fontSize: 14 }}>{error}</p>}
        <button type="submit" className="btn btn-solid" disabled={loading} style={{ justifyContent: "center" }}>
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}

export default function AdminLogin() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
