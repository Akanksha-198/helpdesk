"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { FaSignInAlt } from "react-icons/fa";

export default function LoginPage() {
  const router = useRouter();
  const qp = useSearchParams();
  const next = qp.get("next") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); 
    setLoading(true);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) return setErr(data.error || "Login failed");
    router.push(next);
  }

  return (
    <section className="min-h-screen grid place-items-center bg-[#0f111a] overflow-hidden px-4">
      {/* Animated background circles */}
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-purple-700 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-blue-600 rounded-full blur-3xl opacity-25 animate-pulse"></div>

      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl shadow-2xl bg-gray-900/40 backdrop-blur-md">
        <div className="flex justify-center mb-6">
          <FaSignInAlt className="w-14 h-14 text-white bg-purple-600 p-3 rounded-full shadow-lg" />
        </div>

        <h1 className="text-3xl font-bold text-white mb-2 text-center">Login</h1>
        <p className="text-gray-300 text-center mb-6">Welcome back! Please enter your credentials.</p>

        <form onSubmit={onSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 placeholder-gray-400 text-white focus:border-purple-600 focus:ring focus:ring-purple-600 focus:ring-opacity-30 transition"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 placeholder-gray-400 text-white focus:border-purple-600 focus:ring focus:ring-purple-600 focus:ring-opacity-30 transition"
          />
          {err && <p className="text-sm text-red-400">{err}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-purple-600 text-white py-2.5 font-semibold shadow-lg hover:bg-purple-700 transition transform hover:-translate-y-1 hover:scale-105"
          >
            {loading ? "Logging in..." : "Login"}
            {!loading && <FaSignInAlt className="w-5 h-5" />}
          </button>
        </form>

        <p className="text-sm text-gray-400 mt-4 text-center">
          No account?{" "}
          <Link href="/auth/register" className="text-purple-500 font-semibold hover:underline">
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}
