import Link from "next/link";
import { RegisterForm } from "./register-form";

export const runtime = "edge";

export const metadata = { title: "Cadastrar" };

export default function RegisterPage({
  searchParams,
}: {
  searchParams: { plan?: string };
}) {
  return (
    <div className="w-full max-w-sm space-y-6">
      <header className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Criar conta</h1>
        <p className="text-sm text-muted-foreground">
          Comece com o plano <strong>{searchParams.plan ?? "Essencial"}</strong>.
        </p>
      </header>
      <RegisterForm initialPlan={searchParams.plan ?? "essencial"} />
      <p className="text-sm text-center text-muted-foreground">
        Já tem conta?{" "}
        <Link href="/entrar" className="text-primary hover:underline">
          Entrar
        </Link>
      </p>
    </div>
  );
}
