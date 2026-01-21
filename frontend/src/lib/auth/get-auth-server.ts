import { cookies } from "next/headers";
import { env } from "~/env";
import type { AuthUserResponse } from "./types";

export async function getAuthUserServer() {
  try {
    const cookieStore = await cookies();
    const cookieString = cookieStore.toString();

    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/api/users/auth`, {
      method: "GET",
      headers: {
        Cookie: cookieString,
      },
      cache: "no-store",
    });

    if (!response.ok) return null;

    const user = await response.json() as AuthUserResponse;
    return user;
  } catch (e) {
    return null;
  }
}