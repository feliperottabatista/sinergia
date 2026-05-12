import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b">
        <div className="container h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="inline-block h-6 w-6 rounded-sm bg-primary" aria-hidden />
            EcoConsultor IA
          </Link>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← voltar ao site
          </Link>
        </div>
      </header>
      <main className="flex-1 grid place-items-center px-4 py-12">{children}</main>
    </div>
  );
}
