"use client";

import { useQuery } from "@tanstack/react-query";
import { env } from "~/env";
import type { AuthUserResponse } from "./types";

const AUTH_USER_URL = `${env.NEXT_PUBLIC_API_URL}/api/users/auth`;
const REFRESH_JWT_URL = `${env.NEXT_PUBLIC_API_URL}/api/users/refresh-token`;

export const useAuth = () => {
  return useQuery({
    queryKey: ["auth-user"],
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: false,
    queryFn: async () => {
      try {
        const response = await fetch(AUTH_USER_URL, {
          method: "GET",
          credentials: "include",
        });
    
        if (response.status === 401) {
          const refreshResponse = await fetch(REFRESH_JWT_URL, {
            method: "POST",
            credentials: "include",
          });
    
          if (!refreshResponse.ok) throw new Error("Session expired");

          const user = (await refreshResponse.json()) as AuthUserResponse;
          return user;
        }
        const user = (await response.json()) as AuthUserResponse;
        return user;
      } catch (e) {
        return null;
      }
    }
  })
}
