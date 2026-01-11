"use client";

import { useActionState } from "react";
import { loginUserAction } from "../actions";
import { FormInput } from "./form-input";
import { Button } from "~/components/ui/button";

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginUserAction, {
    status: "IDLE",
  });

  return (
    <div className="flex flex-col items-center mb-20 max-w-7xl w-full">
      <form action={formAction} className="max-w-md space-y-2 w-1/2">
        <h1 className={`${state.status === "ERROR" ? "text-red-400" : "text-green-400"}`}>{state.status !== "IDLE" ? state.message : ""}</h1>
        <FormInput
          label="Email Address"
          name="email"
          id="login-email"
          type="email"
          placeholder="you@example.com"
          defaultValue={state.status === "ERROR" ? state.email : ""}
        />

        <FormInput
          label="Password"
          name="password"
          id="login-password"
          type="password"
          placeholder="••••••••"
        />

        <Button
          type="submit"
          disabled={isPending}
          className="w-full"
        >
          {isPending ? "Creating Account..." : "Sign Up"}
        </Button>
      </form>
    </div>
  )
}