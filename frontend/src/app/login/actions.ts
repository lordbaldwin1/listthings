"use server";

import { env } from "~/env";

export type CreateUserActionState =
  | { status: "IDLE" }
  | { status: "SUCCESS"; message: string }
  | { status: "ERROR"; message: string; errors?: Record<string, string[]>, email?: string };

export type LoginUserActionState =
  | { status: "IDLE" }
  | { status: "SUCCESS" | "ERROR"; message: string; email?: string; }


export async function createUserAction(_prevState: any, formData: FormData): Promise<CreateUserActionState> {
  const email = formData.get("email") as string;
  const rawData = Object.fromEntries(formData);

  try {
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/api/users/create`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(rawData),
    });

    const result = await response.json(); // not type safe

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

export async function loginUserAction(_prevState: any, formData: FormData): Promise<LoginUserActionState> {
  const email = formData.get("email") as string;
  const rawData = Object.fromEntries(formData);

  try {
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/api/users/login`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(rawData),
    });

    const result = await response.json(); // not type safe

    if (!response.ok) {
      return {
        status: "ERROR",
        message: result.message,
        email: email,
      }
    }

    return { status: "SUCCESS", message: result.message };
  } catch (e) {
    console.log("failing in action");
    return { status: "ERROR", message: "An unknown error has occurred, please try again later.", email: email }
  }
}