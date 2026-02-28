"use client";

import {
  ArrowRight,
  X,
  Layout,
  AlignLeft,
  CheckCircle2,
  Circle,
} from "lucide-react";
import { Task, TaskStatus } from "@/types";
import { useState } from "react";

type Props = {
  isModalOpen: boolean;
  setIsModalOpen: (value: boolean) => void;
};

const AddTaskModal = ({ isModalOpen, setIsModalOpen }: Props) => {
  const [taskData, setTaskData] = useState<
    Omit<Task, "id" | "createdAt" | "updatedAt">
  >({
    title: "",
    description: "",
    status: TaskStatus.TODO,
  });

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-md transition-opacity duration-500 animate-in fade-in"
        onClick={() => setIsModalOpen(false)}
      />

      <div className="glass-card w-full max-w-xl rounded-[2.5rem] p-8 md:p-12 relative z-10 animate-in zoom-in-95 duration-500 border border-white/10 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.8)] overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/5 rounded-full -ml-24 -mb-24 blur-3xl" />

        <div className="flex items-center justify-between mb-12 relative z-10">
          <div>
            <h2 className="text-3xl font-black mb-2 bg-clip-text text-transparent bg-linear-to-b from-white to-white/60">
              New Task
            </h2>
            <div className="w-12 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
          </div>
          <button
            onClick={() => setIsModalOpen(false)}
            className="p-3 bg-white/5 cursor-pointer hover:bg-white/10 rounded-2xl text-neutral-500 hover:text-white transition-all active:scale-90 border border-white/5"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-8 relative z-10">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 ml-1">
              <Layout className="w-3.5 h-3.5 text-primary" />
              <label className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em]">
                Task Title
              </label>
            </div>
            <input
              type="text"
              placeholder="What needs to be done?"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 transition-all duration-300"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2 ml-1">
              <AlignLeft className="w-3.5 h-3.5 text-neutral-500" />
              <label className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em]">
                Description
              </label>
            </div>
            <textarea
              placeholder="Add some details..."
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 transition-all duration-300 resize-none"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2 ml-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-500" />
              <label className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em]">
                Status
              </label>
            </div>
            <div className="flex space-x-4">
              {[
                { label: "Todo", value: TaskStatus.TODO, icon: Circle },
                {
                  label: "Completed",
                  value: TaskStatus.COMPLETED,
                  icon: CheckCircle2,
                },
              ].map((status) => (
                <button
                  key={status.value}
                  className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all duration-300 flex items-center justify-center space-x-2 ${
                    taskData.status === status.value
                      ? "bg-primary/20 border-primary text-primary shadow-[0_0_15px_rgba(99,102,241,0.2)]"
                      : "bg-white/5 border-white/10 text-neutral-500 hover:border-white/20"
                  }`}
                >
                  <status.icon className="w-3.5 h-3.5" />
                  <span>{status.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6">
            <button className="w-full cursor-pointer bg-primary hover:bg-primary-hover text-white font-black text-[13px] uppercase tracking-[0.2em] py-6 rounded-2xl shadow-2xl shadow-primary/40 flex items-center justify-center group transition-all duration-500 hover:scale-[1.02] active:scale-[0.98]">
              Add Task
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTaskModal;
