"use client";
import { useDispatch, useSelector } from "react-redux";
import {
  clearUser,
  selectCurrentUser,
  setAccessToken,
  setUser,
} from "@/features/auth/authSlice";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useRefreshTokenMutation } from "@/features/auth/authApi";
import { AppDispatch } from "@/store";

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const user = useSelector(selectCurrentUser);
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch<AppDispatch>();
  const publicRoutes = ["/", "/login", "/register"];

  const [refreshToken] = useRefreshTokenMutation();

  const refresh = async () => {
    try {
      const response = await refreshToken().unwrap();
      if (response.accessToken && response.user) {
        dispatch(setAccessToken(response.accessToken));
        dispatch(setUser(response.user));
      } else {
        dispatch(clearUser());
        if (!publicRoutes.includes(pathname)) {
          router.push("/login");
        }
      }
    } catch (error) {
      dispatch(clearUser());
      if (!publicRoutes.includes(pathname)) {
        router.push("/login");
      }
    }
  };

  useEffect(() => {
    if (!user) {
      refresh();
    }

    if (user && ["/login", "/register"].includes(pathname)) {
      router.push("/dashboard");
    }
  }, [user, router, pathname]);

  return <>{children}</>;
};

export default AuthProvider;
