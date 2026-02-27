"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", { email, password });
  };

  return (
    <div className="mesh-gradient min-h-screen flex items-center justify-center p-4">
      <div className="absolute top-[10%] left-[10%] w-120 h-120 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[10%] right-[10%] w-140 h-140 bg-purple-600/20 rounded-full blur-[140px] pointer-events-none animate-pulse delay-700" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-160 h-160 bg-primary/10 rounded-full blur-[160px] pointer-events-none" />

      <main className="glass-card w-full max-w-[460px] rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden backdrop-blur-3xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 rounded-full -ml-16 -mb-16 blur-3xl" />

        <div className="flex flex-col items-center mb-12 text-center relative z-10">
          <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center mb-6 shadow-2xl shadow-primary/40 group rotate-3 hover:rotate-0 transition-transform duration-500">
            <svg
              viewBox="0 0 24 24"
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-3 bg-clip-text text-transparent bg-linear-to-b from-white to-white/60">
            Welcome Back
          </h1>
          <p className="text-neutral-400 text-base max-w-[280px]">
            Access your tasks and stay productive with clarity.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
          <div className="space-y-3">
            <label
              htmlFor="email"
              className="text-[11px] font-bold text-neutral-400 uppercase tracking-[0.2em] ml-1"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@company.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 focus:border-primary/40 transition-all duration-300"
            />
          </div>

          <div className="space-y-3">
            <label
              htmlFor="password"
              className="text-[11px] font-bold text-neutral-400 uppercase tracking-[0.2em]"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 focus:border-primary/40 transition-all duration-300"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] mt-4"
          >
            Sign In
          </button>
        </form>

        <p className="mt-12 text-center text-sm text-neutral-500 relative z-10">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="text-primary font-bold hover:text-primary-hover transition-colors underline underline-offset-8"
          >
            Create an account
          </Link>
        </p>
      </main>
    </div>
  );
}
