import { requireUser } from "@/lib/session";
import { Sidebar } from "@/components/app/sidebar";
import { Topbar } from "@/components/app/topbar";
import { MobileNavDrawer } from "@/components/app/mobile-nav";
import { Onboarding } from "@/components/app/onboarding";
import { Toaster } from "@/components/ui/toaster";

export const runtime = "edge";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <MobileNavDrawer />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar userName={user.name ?? user.email} planName={user.plan?.name} />
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden">{children}</main>
      </div>
      <Toaster />
      <Onboarding userName={user.name ?? user.email} />
    </div>
  );
}
