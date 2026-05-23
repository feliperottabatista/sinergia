import Link from "next/link";
import { BrandMark } from "@/components/marketing/brand-mark";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col sinergia-curve">
      <header className="border-b border-sa-sand/60">
        <div className="container h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <BrandMark className="h-7 w-7" />
            <div className="font-display text-xl leading-none">
              Sinergia{" "}
              <span className="font-light text-muted-foreground">Ambiental</span>
            </div>
          </Link>
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            ← voltar ao site
          </Link>
        </div>
      </header>
      <main className="flex-1 grid place-items-center px-4 py-12">
        {children}
      </main>
    </div>
  );
}
