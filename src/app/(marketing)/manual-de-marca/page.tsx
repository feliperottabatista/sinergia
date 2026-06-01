import fs from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";
import { BrandMark } from "@/components/marketing/brand-mark";
import { SinergiaCurve } from "@/components/marketing/sinergia-curve";

export const metadata = { title: "Manual de marca" };

const NUCLEO = [
  { name: "Verde Floresta", hex: "#1F3D2B", note: "Primária" },
  { name: "Verde Mata", hex: "#2E5A3C", note: "Secundária" },
  { name: "Creme Papel", hex: "#F2ECD8", note: "Fundo" },
];

const SUPORTE = [
  { name: "Verde Sálvia", hex: "#7C9A6E" },
  { name: "Verde Limo Claro", hex: "#C7D9A8" },
  { name: "Areia Quente", hex: "#E4D8B4" },
  { name: "Pedra", hex: "#5B6B5A" },
  { name: "Carvão Vegetal", hex: "#15201A" },
];

const FUNCIONAIS = [
  { name: "Âmbar Aviso", hex: "#B58A3A" },
  { name: "Terracota Erro", hex: "#A24A37" },
  { name: "Águia Sucesso", hex: "#3E7A4E" },
  { name: "Azul Rio", hex: "#3B6E7A" },
];

async function loadManual(): Promise<string> {
  const file = path.join(process.cwd(), "docs", "brand", "manual-de-marca.md");
  const raw = await fs.readFile(file, "utf8");
  return marked.parse(raw, { gfm: true, breaks: false }) as string;
}

export default async function ManualDeMarcaPage() {
  const html = await loadManual();
  return (
    <article className="container py-16 max-w-4xl space-y-14">
      <header className="space-y-5">
        <div className="eyebrow">Identidade visual e verbal</div>
        <h1 className="display-xl">Manual de marca</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
          Referência canônica da identidade Sinergia Ambiental. Define paleta,
          tipografia, voz, escopo profissional e governança da marca.
        </p>
        <div className="text-xs text-muted-foreground tracking-widest uppercase">
          v1.2 · documento de referência interna
        </div>
      </header>

      {/* Cartões visuais — paleta e símbolo */}
      <section className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
        <div className="surface p-7 flex flex-col items-center justify-center text-center gap-4">
          <div className="brand-chip">
            <BrandMark className="h-24 w-24" />
          </div>
          <div>
            <div className="font-display text-2xl">Sinergia</div>
            <div className="text-sm text-muted-foreground">
              <span className="font-light">Consultoria Ambiental</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground italic">
            Símbolo + wordmark · Cormorant Garamond
          </p>
        </div>

        <div className="space-y-4">
          <div className="eyebrow">Paleta — núcleo</div>
          <div className="grid grid-cols-3 gap-3">
            {NUCLEO.map((c) => (
              <Swatch key={c.hex} {...c} />
            ))}
          </div>
          <div className="eyebrow pt-2">Suporte</div>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {SUPORTE.map((c) => (
              <Swatch key={c.hex} {...c} />
            ))}
          </div>
          <div className="eyebrow pt-2">Funcionais (parcimônia)</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {FUNCIONAIS.map((c) => (
              <Swatch key={c.hex} {...c} />
            ))}
          </div>
        </div>
      </section>

      {/* Tipografia em amostra */}
      <section className="space-y-5">
        <div className="eyebrow">Tipografia</div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="surface p-7 space-y-3">
            <div className="text-xs text-muted-foreground tracking-widest uppercase">
              Display · Cormorant Garamond
            </div>
            <div className="font-display text-5xl text-foreground leading-none">
              Aa Bb Çç
            </div>
            <div className="font-display text-2xl text-muted-foreground italic">
              Serifa de transição, alto contraste.
            </div>
          </div>
          <div className="surface p-7 space-y-3">
            <div className="text-xs text-muted-foreground tracking-widest uppercase">
              Texto · Inter
            </div>
            <div className="font-sans text-4xl text-foreground leading-none">
              Aa Bb Çç
            </div>
            <div className="font-sans text-base text-muted-foreground">
              Sans-serif neutra, legível em tela.
            </div>
          </div>
        </div>
      </section>

      <SinergiaCurve variant="divider" className="opacity-50" />

      {/* Conteúdo bruto do manual */}
      <div
        className="prose-sa max-w-none [&_h2]:font-display [&_h2]:text-3xl [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:font-display [&_h3]:text-xl [&_h3]:mt-6 [&_h3]:mb-2 [&_h2]:border-b [&_h2]:border-sa-sand/60 [&_h2]:pb-2 [&_blockquote]:border-l-2 [&_blockquote]:border-sa-mata [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-foreground/80 [&_table]:text-sm [&_th]:text-left [&_th]:pr-4 [&_th]:py-2 [&_td]:pr-4 [&_td]:py-2 [&_table]:border-collapse [&_th]:border-b [&_td]:border-b [&_th]:border-sa-sand [&_td]:border-sa-sand/60"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </article>
  );
}

function Swatch({
  name,
  hex,
  note,
}: {
  name: string;
  hex: string;
  note?: string;
}) {
  return (
    <div className="space-y-1.5">
      <div
        className="aspect-square rounded-md border border-sa-sand/60"
        style={{ backgroundColor: hex }}
        aria-hidden
      />
      <div className="space-y-0.5">
        <div className="text-xs font-medium leading-tight">{name}</div>
        <div className="text-[10px] text-muted-foreground font-mono">{hex}</div>
        {note && (
          <div className="text-[10px] text-muted-foreground italic">{note}</div>
        )}
      </div>
    </div>
  );
}
