"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-client";

export default function StudioLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await signIn.email({ email, password });

    setLoading(false);

    if (result.error) {
      setError("Invalid email or password.");
      return;
    }

    router.push("/studio/dashboard");
  }

  return (
    <div className="mx-auto max-w-md py-24">
      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-[#5f5556]" />
          <span className="h-3 w-3 rounded-full bg-[#5c5444]" />
          <span className="h-3 w-3 rounded-full bg-[#425045]" />
          <span className="ml-2 text-xs text-muted">mani@devops: ~/studio</span>
        </div>
        <div className="px-6 py-8">
          <p className="text-accent">
            mani@devops:~$ <span className="text-ink">login</span>
          </p>
          <form onSubmit={handleSubmit} className="mt-6">
            <div>
              <label htmlFor="email">email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="password">password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p role="alert">{error}</p>}
            <button type="submit" disabled={loading}>
              {loading ? "authenticating..." : "sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}