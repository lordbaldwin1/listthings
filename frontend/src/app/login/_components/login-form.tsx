"use client";

import { useState, useTransition } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { loginUser, type LoginUserActionState } from "../actions";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";

export default function LoginForm() {
  const [state, setState] = useState<LoginUserActionState>({ status: "IDLE" });
  const [isPending, startTransition] = useTransition();
  const queryClient = useQueryClient();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    startTransition(async () => {
      const result = await loginUser({ email, password });
      setState(result);
      
      if (result.status === "SUCCESS") {
        // Invalidate auth query to refetch user data
        await queryClient.invalidateQueries({ queryKey: ["auth-user"] });
      }
    });
  };

  return (
    <div className="flex flex-col items-center mb-20 max-w-7xl w-full">
      <form onSubmit={handleSubmit} className="max-w-md space-y-4 w-1/2">
        <div className="h-6 flex items-center justify-center">
           {state.status === "ERROR" && (
             <p className="text-sm font-medium text-red-400 text-center">
               {state.message}
             </p>
           )}
           {state.status === "SUCCESS" && (
             <p className="text-sm font-medium text-green-400 text-center">
               {state.message}
             </p>
           )}
        </div>

        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="login-email">Email Address</Label>
          <Input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            required
            defaultValue={state.status === "ERROR" ? state.email : ""}
          />
        </div>

        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="login-password">Password</Label>
          <Input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            required
          />
        </div>

        <Button
          type="submit"
          disabled={isPending}
          className="w-full"
        >
          {isPending ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  )
}