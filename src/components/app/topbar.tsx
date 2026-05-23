import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { LogoutButton } from "./logout-button";
import { MobileNavTrigger } from "./mobile-nav";

export function Topbar({
  userName,
  planName,
}: {
  userName: string;
  planName?: string | null;
}) {
  return (
    <header className="h-16 border-b border-sa-sand/60 bg-background/85 backdrop-blur sticky top-0 z-30">
      <div className="h-full px-4 md:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <MobileNavTrigger />
          <div className="text-sm text-muted-foreground truncate">
            Olá,{" "}
            <span className="text-foreground font-medium">{userName}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          {planName && (
            <Badge variant="secondary" className="hidden sm:inline-flex">
              {planName}
            </Badge>
          )}
          <ThemeToggle />
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
