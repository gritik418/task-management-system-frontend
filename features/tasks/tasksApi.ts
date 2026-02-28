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
    deleteTask: builder.mutation<
      AddTaskResponse,
      { token: string; taskId: string }
    >({
      query: ({ token, taskId }) => ({
        url: `/${taskId}`,
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["Tasks"],
    }),
    getTasks: builder.query<
      GetTasksResponse,
      {
        token: string;
        searchQuery?: string;
        filter?: TaskStatus | "";
        page?: number;
        limit?: number;
      }
    >({
      query: ({ token, searchQuery, filter, page, limit }) => {
        let url: string = "/";
        let params = new URLSearchParams();

        if (filter && filter in TaskStatus) {
          params.append("status", filter);
        }

        if (searchQuery) {
          params.append("search", searchQuery);
        }
        if (page) {
          params.append("page", page.toString());
        }
        if (limit) {
          params.append("limit", limit.toString());
        }
        return {
          url: url + "?" + params.toString(),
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

export const {
  useAddTaskMutation,
  useGetTasksQuery,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = tasksApi;

export default tasksApi;
