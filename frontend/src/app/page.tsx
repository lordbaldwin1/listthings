"use client";

import { Loader } from "lucide-react";
import { ThemeToggle } from "~/components/theme-toggle";
import { useAuth } from "~/lib/auth/use-auth";

export default function HomePage() {
  const { data: user, isLoading } = useAuth();

  return (
    <main>
      <ThemeToggle />
      {isLoading ? <Loader className="animate-spin" /> : user ? user.email : "no user"}
    </main>
  );
}
