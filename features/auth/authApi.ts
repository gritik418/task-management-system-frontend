import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  LoginInput,
  LoginResponse,
  RegisterInput,
  RegisterResponse,
} from "./auth.interface";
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
        credentials: "include",
      }),
    }),
    register: builder.mutation<RegisterResponse, RegisterInput>({
      query: (data) => ({
        url: "/register",
        method: "POST",
        body: data,
      }),
    }),
    refreshToken: builder.mutation<LoginResponse, void>({
      query: () => ({
        url: "/refresh",
        method: "POST",
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRefreshTokenMutation,
  useRegisterMutation,
} = authApi;

export default authApi;
