import { requireUser } from "@/lib/session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export const runtime = "edge";

export const metadata = { title: "Configurações" };

export default async function SettingsPage() {
  const user = await requireUser();
  return (
    <div className="max-w-2xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Configurações</h1>
        <p className="text-sm text-muted-foreground">Conta, preferências e segurança.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Dados pessoais</CardTitle>
          <CardDescription>Visualização — edição via API.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1.5">
            <Label>Nome</Label>
            <Input defaultValue={user.name ?? ""} readOnly />
          </div>
          <div className="space-y-1.5">
            <Label>Email</Label>
            <Input defaultValue={user.email} readOnly />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preferências</CardTitle>
          <CardDescription>
            O tema (claro/escuro) está disponível na barra superior.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          As demais preferências (idioma, notificações, atalhos) entram em versões futuras.
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Segurança</CardTitle>
          <CardDescription>Recomendações práticas.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>· Senha armazenada com PBKDF2-SHA256 + salt aleatório.</p>
          <p>· Sessão em cookie httpOnly, sameSite=lax, válido por 30 dias.</p>
          <p>· Saída imediata pelo botão no topo direito.</p>
        </CardContent>
      </Card>
    </div>
  );
}
