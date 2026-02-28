import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { LoginInput, LoginResponse } from "./auth.interface";
import { API_BASE_URL } from "@/constants";

const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/auth`,
  }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginInput>({
      query: (credentials) => ({
        url: "/login",
        method: "POST",
        body: credentials,
      }),
    }),
  }),
});

export const { useLoginMutation } = authApi;

export default authApi;
