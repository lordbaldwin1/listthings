"use client";

import { env } from "~/env";

export type CreateUserActionState =
  | { status: "IDLE" }
  | { status: "SUCCESS"; message: string }
  | { status: "ERROR"; message: string; errors?: Record<string, string[]>, email?: string };

export type LoginUserActionState =
  | { status: "IDLE" }
  | { status: "SUCCESS" | "ERROR"; message: string; email?: string; }

export async function createUser(data: { email: string; password: string }): Promise<CreateUserActionState> {
  const { email } = data;

  try {
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/api/users/create`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: "ERROR",
        message: result.message,
        errors: result.errors,
        email: email,
      }
    }

    return { status: "SUCCESS", message: result.message }
  } catch (e) {
    return { status: "ERROR", message: "An unknown error has occurred, please try again later.", email: email }
  }
}

export async function loginUser(data: { email: string; password: string }): Promise<LoginUserActionState> {
  const { email } = data;

  try {
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/api/users/login`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: "ERROR",
        message: result.message,
        email: email,
      }
    }

    return { status: "SUCCESS", message: result.message };
  } catch (e) {
    return { status: "ERROR", message: "An unknown error has occurred, please try again later.", email: email }
  }
}