"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { useRegisterMutation } from "@/features/auth/authApi";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
}

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [userRegister] = useRegisterMutation();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      passwordConfirmation: "",
    },
  });

  const onSubmit = async (data: RegisterInput) => {
    try {
      const response = await userRegister(data).unwrap();
      if (response.success) {
        toast.success("Account created successfully. Please login.");

        router.push("/login");
      } else {
        toast.error(response?.message || "Failed to register");
      }
    } catch (error: any) {
      const message =
        error?.data?.message || error.message || "Failed to register";

      if (error?.data?.errors) {
        if (error.data.errors?.name) {
          setError("name", {
            message: error.data.errors.name,
          });
        }
        if (error.data.errors?.email) {
          setError("email", {
            message: error.data.errors.email,
          });
        }
        if (error.data.errors?.passwordConfirmation) {
          setError("passwordConfirmation", {
            message: error.data.errors.passwordConfirmation,
          });
        }
        if (error.data.errors?.password) {
          setError("password", {
            message: error.data.errors.password,
          });
        }
      }
      toast.error(message);
    }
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

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 relative z-10"
        >
          <div>
            <label
              htmlFor="name"
              className="text-[11px] mb-3 font-bold text-neutral-400 uppercase tracking-[0.2em] ml-1"
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="John Doe"
              required
              {...register("name")}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 focus:border-primary/40 transition-all duration-300"
            />

            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="text-[11px] mb-3 font-bold text-neutral-400 uppercase tracking-[0.2em] ml-1"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@company.com"
              required
              {...register("email")}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 focus:border-primary/40 transition-all duration-300"
            />

            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="text-[11px] mb-3 font-bold text-neutral-400 uppercase tracking-[0.2em] ml-1"
            >
              Password
            </label>
            <div className="relative group/pass">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                required
                {...register("password")}
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-5 pr-12 py-4 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 focus:border-primary/40 transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" strokeWidth={2} />
                ) : (
                  <Eye className="w-5 h-5" strokeWidth={2} />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="confirmPassword"
              className="text-[11px] mb-3 font-bold text-neutral-400 uppercase tracking-[0.2em] ml-1"
            >
              Confirm Password
            </label>
            <div className="relative group/pass">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                required
                {...register("passwordConfirmation")}
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-5 pr-12 py-4 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 focus:border-primary/40 transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors"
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
            {errors.passwordConfirmation && (
              <p className="text-red-500 text-xs mt-1">
                {errors.passwordConfirmation.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary cursor-pointer hover:bg-primary-hover text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] mt-4"
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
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
