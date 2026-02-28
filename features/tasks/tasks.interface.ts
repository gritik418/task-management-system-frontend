import { TaskStatus } from "@/types";

export interface TaskInput {
  title: string;
  description?: string;
  status?: TaskStatus;
}

export interface AddTaskResponse {
  success: boolean;
  message: string;
  task?: Task;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface GetTasksResponse {
  success: boolean;
  message: string;
  tasks?: Task[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
