import { API_BASE_URL } from "@/constants";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { AddTaskResponse, TaskInput } from "./tasks.interface";

const tasksApi = createApi({
  reducerPath: "tasksApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/tasks`,
  }),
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
    }),
  }),
});

export const { useAddTaskMutation } = tasksApi;

export default tasksApi;
