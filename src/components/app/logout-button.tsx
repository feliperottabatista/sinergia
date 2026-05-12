"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const router = useRouter();
  async function handle() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/entrar");
    router.refresh();
  }
  return (
    <Button variant="ghost" size="icon" aria-label="Sair" onClick={handle}>
      <LogOut className="h-4 w-4" />
    </Button>
  );
}
