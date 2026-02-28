"use client";

import AddTaskModal from "@/components/AddTaskModal";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import { selectCurrentUser } from "@/features/auth/authSlice";
import { Task, TaskStatus } from "@/types";
import { CheckSquare, Clock, Edit2, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filter, setFilter] = useState<TaskStatus | null>(null);
  const user = useSelector(selectCurrentUser);

  const stats = [
    {
      label: "Total",
      value: "24",
      icon: <CheckSquare className="w-4 h-4" />,
      color: "text-blue-400",
    },
    {
      label: "Todo",
      value: "12",
      icon: <Clock className="w-4 h-4" />,
      color: "text-amber-400",
    },
    {
      label: "Completed",
      value: "8",
      icon: <CheckSquare className="w-4 h-4" />,
      color: "text-emerald-400",
    },
  ];

  const tasks: Task[] = [
    {
      id: "1",
      title: "Website Design",
      description: "",
      status: TaskStatus.TODO,
      createdAt: "",
      updatedAt: "",
    },
    {
      id: "2",
      title: "API Integration",
      status: TaskStatus.COMPLETED,
      description: "",
      createdAt: "",
      updatedAt: "",
    },
    {
      id: "3",
      title: "Client Update",
      status: TaskStatus.TODO,
      description: "",
      createdAt: "",
      updatedAt: "",
    },
    {
      id: "4",
      title: "App Launch",
      status: TaskStatus.TODO,
      description: "",
      createdAt: "",
      updatedAt: "",
    },
  ];

  return (
    <div className="mesh-gradient min-h-screen font-sans selection:bg-primary/30 text-white relative">
      {isModalOpen && (
        <AddTaskModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
        />
      )}

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-160 h-160 bg-indigo-600/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-5%] w-200 h-200 bg-purple-600/5 rounded-full blur-[140px] animate-pulse delay-1000" />
      </div>

      <Navbar />

      <main className="pt-44 pb-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em] leading-none">
                  System Online
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black tracking-tighter">
                Dashboard
              </h1>
              <p className="text-neutral-500 text-lg font-medium">
                Welcome back, <span className="text-white">{user?.name}</span>.
                Here's your focus for today.
              </p>
            </div>
            <button
              onClick={() => {
                setIsModalOpen(true);
              }}
              className="premium-button cursor-pointer bg-primary hover:bg-primary-hover text-white font-black text-[11px] uppercase tracking-[0.2em] px-10 py-5 rounded-2xl shadow-2xl shadow-primary/30 flex items-center transition-all active:scale-95 group"
            >
              <Plus className="w-5 h-5 mr-3 group-hover:rotate-90 transition-transform duration-500" />
              Create Task
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card group p-8 rounded-4xl cursor-default hover:bg-white/5 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div
                    className={`w-2 h-2 rounded-full ${stat.color} blur-[2px] animate-pulse`}
                  />
                </div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`p-4 bg-white/5 rounded-2xl ${stat.color} group-hover:bg-white/10 transition-colors`}
                  >
                    {stat.icon}
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-black tracking-tighter mb-1 transition-all group-hover:scale-110 origin-left duration-500">
                    {stat.value}
                  </div>
                  <div className="text-neutral-500 text-[10px] font-black uppercase tracking-[0.3em]">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="glass-card rounded-4xl border border-white/10 overflow-hidden shadow-2xl">
            <div className="p-8 flex items-center justify-between border-b border-white/5 bg-white/1">
              <div className="flex items-center space-x-10">
                <div className="font-black uppercase tracking-[0.2em] relative group pb-6 -mb-6">
                  All Tasks
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <SearchBar query={searchQuery} setQuery={setSearchQuery} />

                <select
                  className="bg-white/5 border border-white/10 rounded-2xl text-sm text-white px-4 py-3.5 outline-none"
                  onChange={(e) => setFilter(e.target.value as TaskStatus)}
                >
                  <option>All</option>
                  <option value={TaskStatus.TODO}>Todo</option>
                  <option value={TaskStatus.COMPLETED}>Completed</option>
                </select>
              </div>
            </div>

            <div className="divide-y divide-white/5">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="group flex items-center justify-between p-10 hover:bg-white/3 transition-all relative overflow-hidden"
                >
                  <div className="absolute inset-y-0 left-0 w-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="flex items-center space-x-8">
                    <div>
                      <h3 className="font-black text-xl mb-2 group-hover:text-primary transition-colors tracking-tight">
                        {task.title}
                      </h3>
                      <div className="flex items-center space-x-5">
                        <div className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500">
                            {task.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 translate-x-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                    <button
                      onClick={() => {
                        setIsModalOpen(true);
                      }}
                      className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-all shadow-xl"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button className="p-4 rounded-2xl bg-white/5 hover:bg-pink-500/10 text-neutral-400 hover:text-pink-500 transition-all shadow-xl">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
