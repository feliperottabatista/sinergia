import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "Contato" };

export default function ContactPage() {
  return (
    <div className="container py-20 grid gap-14 md:grid-cols-2">
      <div className="space-y-5 max-w-md">
        <div className="eyebrow">Fale com a Sinergia</div>
        <h1 className="display-lg">Vamos conversar sobre o seu fluxo.</h1>
        <p className="text-muted-foreground leading-relaxed">
          Use o formulário ao lado para dúvidas comerciais, parcerias ou apoio
          em casos de uso específicos. Respondemos em até um dia útil.
        </p>
        <div className="space-y-3 text-sm pt-4">
          <div>
            <div className="eyebrow">E-mail</div>
            <div className="text-foreground/90 mt-1">
              <a href="mailto:salessluana@gmail.com" className="hover:underline">
                salessluana@gmail.com
              </a>
            </div>
          </div>
          <div>
            <div className="eyebrow">WhatsApp</div>
            <div className="text-foreground/90 mt-1">
              <a
                href="https://wa.me/5561991312290"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                (61) 99131-2290
              </a>
            </div>
          </div>
          <div>
            <div className="eyebrow">Instagram</div>
            <div className="text-foreground/90 mt-1">
              <a
                href="https://instagram.com/sinergiaconsultoriaamb"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                @sinergiaconsultoriaamb
              </a>
            </div>
          </div>
          <div>
            <div className="eyebrow">Atendimento</div>
            <div className="text-foreground/90 mt-1">
              Segunda a sexta, 9h às 18h (horário de Brasília)
            </div>
          </div>
          <div>
            <div className="eyebrow">Sede</div>
            <div className="text-foreground/90 mt-1">
              Florianópolis · Santa Catarina · atendendo todo o Brasil
            </div>
          </div>
          <div className="pt-3 border-t border-sa-sand/60 text-xs text-muted-foreground">
            Sinergia Consultoria Ambiental Ltda. — ME optante pelo Simples
            Nacional, atuante no escopo do Técnico em Controle Ambiental (CRT).
          </div>
        </div>
      </div>

      <form className="surface p-7 space-y-5" action="/api/contato" method="post">
        <div className="space-y-2">
          <Label htmlFor="name">Nome</Label>
          <Input id="name" name="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Empresa ou escritório</Label>
          <Input id="company" name="company" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Como podemos ajudar?</Label>
          <Textarea id="message" name="message" rows={5} required />
        </div>
        <Button type="submit" className="w-full">Enviar mensagem</Button>
        <p className="text-xs text-muted-foreground">
          Ao enviar, você concorda com a nossa política de privacidade.
        </p>
      </form>
    </div>
  );
}
