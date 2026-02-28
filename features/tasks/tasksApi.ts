import { API_BASE_URL } from "@/constants";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  AddTaskResponse,
  GetTasksResponse,
  TaskInput,
} from "./tasks.interface";
import { TaskStatus } from "@/types";

const tasksApi = createApi({
  reducerPath: "tasksApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/tasks`,
  }),
  tagTypes: ["Tasks"],
  endpoints: (builder) => ({
    addTask: builder.mutation<
      AddTaskResponse,
      { data: TaskInput; token: string }
    >({
      query: ({ data, token }) => ({
        url: "/",
        method: "POST",
        body: data,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["Tasks"],
    }),
    updateTask: builder.mutation<
      AddTaskResponse,
      { data: Partial<TaskInput>; token: string; taskId: string }
    >({
      query: ({ data, token, taskId }) => ({
        url: `/${taskId}`,
        method: "PATCH",
        body: data,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["Tasks"],
    }),
    getTasks: builder.query<
      GetTasksResponse,
      { token: string; searchQuery?: string; filter?: TaskStatus | "" }
    >({
      query: ({ token, searchQuery, filter }) => {
        let url: string = "/";
        if (filter && filter in TaskStatus) {
          url += `?status=${filter}`;
        }

        if (searchQuery) {
          url += `?search=${searchQuery}`;
        }
        return {
          url,
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      providesTags: ["Tasks"],
    }),
  }),
});

export const { useAddTaskMutation, useGetTasksQuery, useUpdateTaskMutation } =
  tasksApi;

export default tasksApi;
