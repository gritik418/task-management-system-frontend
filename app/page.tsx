"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Zap, Shield, Layout, ArrowRight, CheckCircle2 } from "lucide-react";
import Footer from "@/components/Footer";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "@/features/auth/authSlice";

export default function Home() {
  const user = useSelector(selectCurrentUser);

  const features = [
    {
      title: "Create Tasks",
      description: "Quickly capture your ideas and to-dos as they come to you.",
      icon: <Zap className="w-6 h-6" />,
      color: "bg-indigo-500/20 text-indigo-400",
    },
    {
      title: "View & Organize",
      description:
        "Keep track of all your tasks in a clear, distraction-free interface.",
      icon: <Layout className="w-6 h-6" />,
      color: "bg-purple-500/20 text-purple-400",
    },
    {
      title: "Update Progress",
      description:
        "Mark tasks as complete or edit details to keep your list up to date.",
      icon: <CheckCircle2 className="w-6 h-6" />,
      color: "bg-emerald-500/20 text-emerald-400",
    },
    {
      title: "Delete with Ease",
      description:
        "Remove old or completed tasks to keep your workspace clean.",
      icon: <Shield className="w-6 h-6" />,
      color: "bg-pink-500/20 text-pink-400",
    },
  ];

  return (
    <div className="mesh-gradient min-h-screen font-sans selection:bg-primary/30">
      <Navbar />

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-160 h-160 bg-indigo-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-5%] w-200 h-200 bg-purple-600/10 rounded-full blur-[140px] animate-pulse delay-1000" />
      </div>

      <main className="relative z-10">
        <section className="pt-32 pb-20 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest leading-none">
                Simple & Efficient
              </span>
            </div>

            <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 max-w-5xl leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
              Focus on What Matters with{" "}
              <span className="bg-clip-text text-transparent bg-linear-to-r from-primary via-indigo-400 to-purple-400">
                Simple Tasks
              </span>
            </h1>

            <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
              A minimalist task manager designed for personal productivity.
              Create, track, and complete your tasks with zero friction.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              {user?.id ? (
                <Link
                  href={"/dashboard"}
                  className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white font-bold px-10 py-5 rounded-2xl shadow-2xl shadow-primary/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center group"
                >
                  Go to Dashboard
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : (
                <Link
                  href={"/register"}
                  className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white font-bold px-10 py-5 rounded-2xl shadow-2xl shadow-primary/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center group"
                >
                  Start Managing Tasks
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </div>
          </div>
        </section>

        <section id="features" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center mb-20 text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Designed for Simplicity
              </h2>
              <div className="w-24 h-1.5 bg-linear-to-r from-primary to-purple-500 rounded-full mb-8" />
              <p className="text-neutral-400 text-lg max-w-2xl px-4">
                Everything you need to manage your daily tasks effectively,
                without any unnecessary complexity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto gap-8">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="glass-card p-8 rounded-[2.5rem] group hover:bg-white/5 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
                >
                  <div
                    className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-8 shadow-inner`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-400 leading-relaxed text-sm">
                    {feature.description}
                  </p>

                  <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-2 h-2 rounded-full bg-primary/40" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
