"use client";

import { useState, useTransition } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { createUser, type CreateUserActionState } from "../actions";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";

export default function RegisterForm() {
  const [state, setState] = useState<CreateUserActionState>({ status: "IDLE" });
  const [isPending, startTransition] = useTransition();
  const queryClient = useQueryClient();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    startTransition(async () => {
      const result = await createUser({ email, password });
      setState(result);
      
      if (result.status === "SUCCESS") {
        // Invalidate auth query to refetch user data
        await queryClient.invalidateQueries({ queryKey: ["auth-user"] });
      }
    });
  };

  return (
    <div className="flex flex-col items-center mb-18 max-w-7xl w-full">
      <form onSubmit={handleSubmit} className="max-w-md space-y-4 w-1/2">
        <h1 className={`flex items-center justify-center h-4 text-sm font-medium ${
          state.status === "ERROR" ? "text-red-400" : "text-green-400"
        }`}>
          {state.status !== "IDLE" ? state.message : ""}
        </h1>
        
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="email">Email Address</Label>
          <Input 
            name="email"
            id="email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            defaultValue={state.status === "ERROR" ? state.email : ""}
          />
          {state.status === "ERROR" && state.errors?.email && (
            <p className="text-xs text-red-400">{state.errors.email[0]}</p>
          )}
        </div>

        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="password">Password</Label>
          <Input 
            name="password"
            id="password"
            type="password"
            placeholder="••••••••"
          />
          {state.status === "ERROR" && state.errors?.password && (
            <p className="text-xs text-red-400">{state.errors.password[0]}</p>
          )}
        </div>

        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? "Creating Account..." : "Sign Up"}
        </Button>
      </form>
    </div>
  )
}