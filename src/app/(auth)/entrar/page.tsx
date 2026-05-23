import Link from "next/link";
import { LoginForm } from "./login-form";

export const runtime = "edge";

export const metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <div className="w-full max-w-sm space-y-6">
      <header className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Entrar</h1>
        <p className="text-sm text-muted-foreground">
          Acesse seu painel para usar o catálogo de agentes.
        </p>
      </header>
      <LoginForm />
      <p className="text-sm text-center text-muted-foreground">
        Ainda não tem conta?{" "}
        <Link href="/cadastrar" className="text-primary hover:underline">
          Cadastre-se
        </Link>
      </p>
    </div>
  );
}
