"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Register data", {
      fullName,
      email,
      password,
      confirmPassword,
    });
  };

  return (
    <div className="mesh-gradient min-h-screen flex items-center justify-center p-4 py-8 md:py-12 overflow-hidden relative">
      <div className="absolute top-[5%] right-[10%] w-80 md:w-100 h-80 md:h-100 bg-indigo-600/20 rounded-full blur-[80px] md:blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[5%] left-[10%] w-96 md:w-110 h-96 md:h-110 bg-purple-600/20 rounded-full blur-[100px] md:blur-[140px] pointer-events-none animate-pulse delay-700" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] md:w-120 h-[120vw] md:h-120 bg-primary/10 rounded-full blur-[120px] md:blur-[160px] pointer-events-none" />

      <main className="glass-card w-full max-w-[480px] rounded-4xl md:rounded-[2.5rem] p-6 sm:p-10 md:p-14 relative overflow-hidden backdrop-blur-3xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 rounded-full -ml-16 -mb-16 blur-3xl" />

        <div className="flex flex-col items-center mb-6 text-center relative z-10">
          <Logo size={48} className="mb-6" />
          <h1 className="text-4xl font-bold tracking-tight mb-3 bg-clip-text text-transparent bg-linear-to-b from-white to-white/60">
            Create Account
          </h1>
          <p className="text-neutral-400 text-base max-w-[300px]">
            Join us to master your productivity and goals.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="space-y-3">
            <label
              htmlFor="fullName"
              className="text-[11px] font-bold text-neutral-400 uppercase tracking-[0.2em] ml-1"
            >
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="John Doe"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 focus:border-primary/40 transition-all duration-300"
            />
          </div>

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
              className="text-[11px] font-bold text-neutral-400 uppercase tracking-[0.2em] ml-1"
            >
              Password
            </label>
            <div className="relative group/pass">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-5 pr-12 py-4 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 focus:border-primary/40 transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" strokeWidth={2} />
                ) : (
                  <Eye className="w-5 h-5" strokeWidth={2} />
                )}
              </button>
            </div>
          </div>
          <div className="space-y-3">
            <label
              htmlFor="confirmPassword"
              className="text-[11px] font-bold text-neutral-400 uppercase tracking-[0.2em] ml-1"
            >
              Confirm Password
            </label>
            <div className="relative group/pass">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-5 pr-12 py-4 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 focus:border-primary/40 transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors"
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-5 h-5" strokeWidth={2} />
                ) : (
                  <Eye className="w-5 h-5" strokeWidth={2} />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] mt-4"
          >
            Create Account
          </button>
        </form>

        <p className="mt-10 text-center text-sm text-neutral-500 relative z-10">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-primary font-bold hover:text-primary-hover transition-colors underline underline-offset-8"
          >
            Sign in
          </Link>
        </p>
      </main>
    </div>
  );
}
