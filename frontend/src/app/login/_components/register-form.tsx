"use client";

import { useActionState } from "react";
import { createUserAction } from "../actions";
import { FormInput } from "./form-input";
import { Button } from "~/components/ui/button";

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(createUserAction, {
    status: "IDLE",
  });

  return (
    <div className="flex flex-col items-center mb-18 max-w-7xl w-full">
      <form action={formAction} className="max-w-md space-y-4 w-1/2">
        <h1 className={`flex items-center justify-center h-4 ${state.status === "ERROR" ? "text-red-400" : "text-green-400"}`}>{state.status !== "IDLE" ? state.message : ""}</h1>
        <FormInput
          label="Email"
          name="email"
          id="register-email"
          type="email"
          placeholder="lordbaldwin1@gmail.com"
          defaultValue={state.status === "ERROR" ? state.email : ""}
          error={state.status === "ERROR" ? state.errors?.email?.[0] : undefined}
        />

        <FormInput
          label="Password"
          name="password"
          id="register-password"
          type="password"
          placeholder="••••••••"
          error={state.status === "ERROR" ? state.errors?.password?.[0] : undefined}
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