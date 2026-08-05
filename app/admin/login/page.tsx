"use client";

import React, { useState } from "react";
import { login } from "@/actions/auth";
import { useRouter } from "next/navigation";
import { Lock, Mail, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    
    try {
      const res = await login(formData);
      if (res.success) {
        // Redirect to dashboard
        router.push("/admin/dashboard");
        router.refresh();
      } else {
        setError(res.error || "Invalid credentials.");
        setLoading(false);
      }
    } catch (err) {
      setError("An unexpected error occurred.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-white">
      <div className="w-full max-w-md space-y-8 border border-zinc-800 bg-zinc-900/40 p-8 md:p-12 backdrop-blur-md">
        
        {/* Branding Title */}
        <div className="space-y-3 text-center">
          <span className="text-[10px] tracking-[0.3em] uppercase text-zinc-500 font-light">Sarmishtha Singh Chauhan</span>
          <h1 className="font-serif text-3xl md:text-4xl font-light tracking-wide text-zinc-100">
            Control Center
          </h1>
          <p className="text-xs font-light text-zinc-400">
            Access the portfolio content management console.
          </p>
        </div>

        {/* Error Box */}
        {error && (
          <div className="bg-red-950/40 border border-red-900/60 p-4 text-xs tracking-wide text-red-400">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4.5 w-4.5 text-zinc-500" />
              <input
                id="email"
                type="email"
                name="email"
                required
                placeholder="admin@architect.com"
                disabled={loading}
                className="w-full bg-zinc-950/60 border border-zinc-800 rounded-none focus:border-zinc-500 pl-10 pr-4 py-3 text-sm outline-none transition-colors duration-300 font-light text-zinc-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-[10px] uppercase tracking-widest text-zinc-500 font-light block">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4.5 w-4.5 text-zinc-500" />
              <input
                id="password"
                type="password"
                name="password"
                required
                placeholder="••••••••"
                disabled={loading}
                className="w-full bg-zinc-950/60 border border-zinc-800 rounded-none focus:border-zinc-500 pl-10 pr-4 py-3 text-sm outline-none transition-colors duration-300 font-light text-zinc-200"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center space-x-2 bg-zinc-100 text-zinc-950 py-3 text-xs tracking-[0.25em] uppercase hover:bg-zinc-300 transition-colors duration-300 font-light font-medium disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Log In</span>
              )}
            </button>
          </div>
        </form>

        <div className="text-center pt-4">
          <span className="text-[9px] tracking-wider text-zinc-600 uppercase">
            Default: admin@architect.com / admin123
          </span>
        </div>
      </div>
    </div>
  );
}
