"use client";

import AddTaskModal from "@/components/AddTaskModal";
import Navbar from "@/components/Navbar";
import Pagination from "@/components/Pagination";
import SearchBar from "@/components/SearchBar";
import TaskItem from "@/components/TaskItem";
import UpdateTaskModal from "@/components/UpdateTaskModal";
import {
  selectAccessToken,
  selectCurrentUser,
} from "@/features/auth/authSlice";
import { useGetTasksQuery } from "@/features/tasks/tasksApi";
import { Task, TaskStatus } from "@/types";
import { CheckSquare, Clock, Edit2, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filter, setFilter] = useState<TaskStatus | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalTasks, setTotalTasks] = useState<number>(0);

  const user = useSelector(selectCurrentUser);
  const token = useSelector(selectAccessToken);

  const { data, isLoading } = useGetTasksQuery(
    {
      token: token as string,
      searchQuery,
      filter: filter as TaskStatus | "",
      limit,
      page,
    },
    {
      skip: !token,
    },
  );

  const stats = [
    {
      label: "Total",
      value: totalTasks,
      icon: <CheckSquare className="w-4 h-4" />,
      color: "text-blue-400",
    },
  ];

  useEffect(() => {
    if (data?.tasks) {
      setTasks(data.tasks as Task[]);
    }
    if (data?.pagination) {
      setTotalPages(data.pagination.totalPages);
      setPage(data.pagination.page);
      setLimit(data.pagination.limit);
      setTotalTasks(data.pagination.total);
    }
  }, [data]);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, filter]);

  return (
    <div className="mesh-gradient min-h-screen font-sans selection:bg-primary/30 text-white relative">
      {isModalOpen && (
        <AddTaskModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
        />
      )}

      {isEditModalOpen && (
        <UpdateTaskModal
          isModalOpen={isEditModalOpen}
          setIsModalOpen={setIsEditModalOpen}
          currentTask={currentTask}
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
            <div className="p-8 flex items-start gap-4 md:items-center flex-col md:flex-row justify-between border-b border-white/5 bg-white/1">
              <div className="flex items-center space-x-10">
                <div className="font-black uppercase tracking-[0.2em] relative group pb-6 -mb-6">
                  All Tasks
                </div>
              </div>

              <div className="flex gap-4 flex-col md:flex-row md:items-center space-x-4">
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

            {isLoading ? (
              <div className="flex items-center justify-center h-full py-24">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z"
                    opacity=".25"
                  />
                  <path
                    fill="currentColor"
                    d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"
                  >
                    <animateTransform
                      attributeName="transform"
                      dur="0.75s"
                      repeatCount="indefinite"
                      type="rotate"
                      values="0 12 12;360 12 12"
                    />
                  </path>
                </svg>
              </div>
            ) : tasks.length === 0 ? (
              <div className="flex items-center justify-center h-full py-24">
                <p className="text-neutral-500 text-lg font-medium">
                  No tasks found
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {tasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    setIsModalOpen={setIsEditModalOpen}
                    setCurrentTask={setCurrentTask}
                  />
                ))}

                {tasks.length > 0 && totalPages > 0 && (
                  <Pagination
                    totalPages={totalPages}
                    currentPage={page}
                    onPageChange={(page) => {
                      setPage(page);
                    }}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
