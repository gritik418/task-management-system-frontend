"use client";

import { selectAccessToken } from "@/features/auth/authSlice";
import { TaskInput } from "@/features/tasks/tasks.interface";
import { useUpdateTaskMutation } from "@/features/tasks/tasksApi";
import { Task, TaskStatus } from "@/types";
import {
  AlignLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Layout,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

type Props = {
  isModalOpen: boolean;
  setIsModalOpen: (value: boolean) => void;
  currentTask: Task | null;
};

const UpdateTaskModal = ({
  isModalOpen,
  setIsModalOpen,
  currentTask,
}: Props) => {
  const [updateTask] = useUpdateTaskMutation();
  const token: string = useSelector(selectAccessToken) as string;
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<TaskInput>({
    defaultValues: {
      title: currentTask?.title || "",
      description: currentTask?.description || "",
      status: currentTask?.status || TaskStatus.TODO,
    },
  });

  const onSubmit = async (data: TaskInput) => {
    try {
      if (!currentTask?.id) {
        toast.error("Task not found");
        return;
      }
      const response = await updateTask({
        data,
        token,
        taskId: currentTask?.id,
      }).unwrap();
      if (response.success) {
        toast.success("Task updated successfully");
        setIsModalOpen(false);
      } else {
        toast.error(response?.message || "Failed to update task");
      }
    } catch (error: any) {
      const message =
        error?.data?.message || error.message || "Failed to update task";

      if (error?.data?.errors) {
        if (error.data.errors?.title) {
          setError("title", {
            message: error.data.errors.title,
          });
        }
        if (error.data.errors?.description) {
          setError("description", {
            message: error.data.errors.email,
          });
        }
        if (error.data.errors?.status) {
          setError("status", {
            message: error.data.errors.status,
          });
        }
      }
      toast.error(message);
    }
  };

  if (!isModalOpen) return null;

  if (!token) {
    toast.error("Please login to update a task");
    router.push("/login");
    return null;
  }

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
              Update Task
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

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-8 relative z-10"
        >
          <div>
            <div className="flex items-center space-x-2 mb-4 ml-1">
              <Layout className="w-3.5 h-3.5 text-primary" />
              <label className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em]">
                Task Title
              </label>
            </div>

            <input
              type="text"
              {...register("title")}
              placeholder="Task Title"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 transition-all duration-300"
            />

            {errors.title && (
              <p className="text-red-500 text-xs mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center space-x-2 mb-4 ml-1">
              <AlignLeft className="w-3.5 h-3.5 text-neutral-500" />
              <label className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em]">
                Description
              </label>
            </div>
            <textarea
              {...register("description")}
              placeholder="Add some details..."
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 transition-all duration-300 resize-none"
            />

            {errors.description && (
              <p className="text-red-500 text-xs mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center space-x-2 mb-4 ml-1">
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
                  type="button"
                  className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all duration-300 flex items-center justify-center space-x-2 ${
                    status.value === watch("status")
                      ? "bg-primary/20 border-primary text-primary shadow-[0_0_15px_rgba(99,102,241,0.2)]"
                      : "bg-white/5 border-white/10 text-neutral-500 hover:border-white/20"
                  }`}
                  onClick={() => {
                    setValue("status", status.value);
                  }}
                >
                  <status.icon className="w-3.5 h-3.5" />
                  <span>{status.label}</span>
                </button>
              ))}
            </div>

            {errors.status && (
              <p className="text-red-500 text-xs mt-1">
                {errors.status.message}
              </p>
            )}
          </div>

          <div className="pt-6">
            <button
              disabled={isSubmitting}
              type="submit"
              className="w-full cursor-pointer bg-primary hover:bg-primary-hover text-white font-black text-[13px] uppercase tracking-[0.2em] py-6 rounded-2xl shadow-2xl shadow-primary/40 flex items-center justify-center group transition-all duration-500 hover:scale-[1.02] active:scale-[0.98]"
            >
              {isSubmitting ? "Updating..." : "Update Task"}
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateTaskModal;
