import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { LogoutButton } from "./logout-button";

export function Topbar({
  userName,
  planName,
}: {
  userName: string;
  planName?: string | null;
}) {
  return (
    <header className="h-16 border-b bg-background/80 backdrop-blur sticky top-0 z-30">
      <div className="h-full px-4 md:px-6 flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Olá, <span className="text-foreground font-medium">{userName}</span>
        </div>
        <div className="flex items-center gap-3">
          {planName && <Badge variant="secondary">{planName}</Badge>}
          <ThemeToggle />
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
