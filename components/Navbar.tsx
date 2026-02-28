"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "@/features/auth/authSlice";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const user = useSelector(selectCurrentUser);

  console.log(user);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 pointer-events-none">
      <div className="max-w-7xl mx-auto">
        <div className="glass-card rounded-2xl px-6 py-3 flex items-center justify-between backdrop-blur-3xl border border-white/10 pointer-events-auto">
          <Link href="/" className="flex cursor-pointer items-center group">
            <Logo
              size={24}
              isHorizontal={true}
              showText={true}
              textSize={22}
              className="group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {user && user.id ? (
            <div className="hidden md:flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="bg-primary cursor-pointer hover:bg-primary-hover text-white text-sm font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Dashboard
              </Link>
            </div>
          ) : (
            <div className="hidden md:flex items-center space-x-4">
              <Link
                href="/login"
                className="text-sm cursor-pointer font-bold text-neutral-400 hover:text-white transition-colors"
              >
                Sign In
              </Link>

              <Link
                href="/register"
                className="bg-primary cursor-pointer hover:bg-primary-hover text-white text-sm font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Get Started
              </Link>
            </div>
          )}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-neutral-400 hover:text-white transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-2 glass-card rounded-4xl p-6 backdrop-blur-3xl border border-white/10 animate-in fade-in slide-in-from-top-4 duration-300 pointer-events-auto">
            <div className="flex flex-col space-y-4">
              {user && user.id ? (
                <div className="flex flex-col space-y-4 pt-2">
                  <Link
                    href="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="bg-primary hover:bg-primary-hover text-white text-center py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all"
                  >
                    Dashboard
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col space-y-4 pt-2">
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="text-center py-3 text-neutral-400 font-bold hover:text-white transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsOpen(false)}
                    className="bg-primary hover:bg-primary-hover text-white text-center py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
