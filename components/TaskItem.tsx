import { Edit2, Trash2 } from "lucide-react";
import React from "react";
import { Task } from "@/types";

type Props = {
  task: Task;
  setIsModalOpen: (open: boolean) => void;
  setCurrentTask: (task: Task) => void;
};

const TaskItem = ({ task, setIsModalOpen, setCurrentTask }: Props) => {
  return (
    <div
      key={task.id}
      className="group flex items-center justify-between p-10 hover:bg-white/3 transition-all relative overflow-hidden"
    >
      <div className="absolute inset-y-0 left-0 w-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex items-center space-x-8">
        <div>
          <h3 className="font-black text-xl mb-1 group-hover:text-primary transition-colors tracking-tight">
            {task.title}
          </h3>

          <p className="text-neutral-400 text-sm mb-3">{task.description}</p>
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
            setCurrentTask(task);
          }}
          className="p-4 cursor-pointer rounded-2xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-all shadow-xl"
        >
          <Edit2 className="w-5 h-5" />
        </button>
        <button className="p-4 cursor-pointer rounded-2xl bg-white/5 hover:bg-pink-500/10 text-neutral-400 hover:text-pink-500 transition-all shadow-xl">
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
