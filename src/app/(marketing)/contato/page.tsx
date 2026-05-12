import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "Contato" };

export default function ContactPage() {
  return (
    <div className="container py-16 grid gap-12 md:grid-cols-2">
      <div className="space-y-4 max-w-md">
        <h1 className="text-4xl font-semibold tracking-tight">Fale com a gente</h1>
        <p className="text-muted-foreground">
          Use o formulário ao lado para dúvidas comerciais, parcerias ou apoio
          em casos de uso específicos. Respondemos em até 1 dia útil.
        </p>
        <div className="space-y-2 text-sm pt-4">
          <div>
            <div className="font-medium">Email</div>
            <div className="text-muted-foreground">contato@ecoconsultor.example</div>
          </div>
          <div>
            <div className="font-medium">Horário</div>
            <div className="text-muted-foreground">Seg–Sex, 9h às 18h (BRT)</div>
          </div>
        </div>
      </div>

      <form className="surface p-6 space-y-4" action="/api/contato" method="post">
        <div className="space-y-2">
          <Label htmlFor="name">Nome</Label>
          <Input id="name" name="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Empresa</Label>
          <Input id="company" name="company" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Mensagem</Label>
          <Textarea id="message" name="message" rows={5} required />
        </div>
        <Button type="submit" className="w-full">Enviar</Button>
        <p className="text-xs text-muted-foreground">
          Ao enviar, você concorda com a política de privacidade.
        </p>
      </form>
    </div>
  );
}
