import fs from "node:fs/promises";
import path from "node:path";
import Image from "next/image";
import { marked } from "marked";
import { BrandMark } from "@/components/marketing/brand-mark";
import { SinergiaCurve } from "@/components/marketing/sinergia-curve";

const CLAIM_VARIANTS = [
  "A sinergia entre técnica, território e inteligência.",
  "Consultoria ambiental, com IA a quatro mãos.",
  "Mais tempo para o que exige sua assinatura.",
];

const NAO_FAZER = [
  "Verdes neon, esmeraldas saturadas ou verde-bandeira.",
  "Gradientes diagonais “sustentáveis”, glow ou neumorphism.",
  "Emojis 🌱 🌍 ♻️ em peças oficiais.",
  "Claim em primeira pessoa do plural inflada.",
  "IA como protagonista — ela é instrumento.",
  "Vocabulário de engenheiro nas entregas da Sinergia.",
  "Comprometer a legibilidade por estética.",
];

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

      {/* Lockups oficiais — Opção A negativa e Opção B positiva (§4.2) */}
      <section className="space-y-5">
        <div className="eyebrow">Lockups oficiais</div>
        <h2 className="display-md">Duas opções, mesma paleta.</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <figure className="space-y-3">
            <div className="rounded-md overflow-hidden border border-sa-sand/60 bg-sa-forest">
              <Image
                src="/brand/lockup-negative.png"
                alt="Lockup negativo — arte Verde Limo sobre Verde Floresta"
                width={800}
                height={500}
                className="w-full h-auto"
              />
            </div>
            <figcaption className="text-sm space-y-1">
              <div className="font-medium">
                Opção A · <span className="text-muted-foreground">Negativa</span>
              </div>
              <div className="text-xs text-muted-foreground font-mono">
                Floresta #1F3D2B · arte Líquen #C7D9A8
              </div>
            </figcaption>
          </figure>
          <figure className="space-y-3">
            <div className="rounded-md overflow-hidden border border-sa-sand/60 bg-sa-paper">
              <Image
                src="/brand/lockup-positive.png"
                alt="Lockup positivo — arte Verde Floresta sobre Creme Papel"
                width={800}
                height={500}
                className="w-full h-auto"
              />
            </div>
            <figcaption className="text-sm space-y-1">
              <div className="font-medium">
                Opção B · <span className="text-muted-foreground">Positiva</span>
              </div>
              <div className="text-xs text-muted-foreground font-mono">
                Creme #F2ECD8 · arte Floresta #1F3D2B
              </div>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Claim + variações (§2) */}
      <section className="surface p-7 space-y-5 bg-sa-sand/40 dark:bg-card border-sa-sand">
        <div className="eyebrow">Frase-marca · claim</div>
        <p className="font-display text-3xl md:text-4xl leading-snug">
          Inteligência ambiental,{" "}
          <span className="italic text-sa-mata dark:text-sa-lichen">
            com a calma de quem entende o terreno.
          </span>
        </p>
        <div className="border-t border-sa-sand/60 pt-4">
          <div className="eyebrow mb-3">Variações curtas</div>
          <ul className="grid gap-2 md:grid-cols-3 text-sm font-display italic text-sa-mata dark:text-sa-lichen">
            {CLAIM_VARIANTS.map((v) => (
              <li
                key={v}
                className="border-l-2 border-sa-sage/60 pl-3 leading-snug"
              >
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proporção cromática 60/30/8/2 (§5.5) */}
      <section className="space-y-4">
        <div className="eyebrow">Proporção sugerida</div>
        <h2 className="display-md">60 · 30 · 8 · 2</h2>
        <div
          className="flex h-10 rounded-md overflow-hidden border border-sa-sand/60"
          role="img"
          aria-label="Barra de proporção cromática: 60% neutros, 30% verde núcleo, 8% suporte, 2% funcionais"
        >
          <div className="bg-sa-sand grid place-items-center text-xs font-mono text-sa-forest" style={{ flex: 60 }}>
            60% neutros
          </div>
          <div className="bg-sa-forest grid place-items-center text-xs font-mono text-sa-paper" style={{ flex: 30 }}>
            30% verde núcleo
          </div>
          <div className="bg-sa-sage grid place-items-center text-xs font-mono text-sa-paper" style={{ flex: 8 }}>
            8%
          </div>
          <div className="bg-sa-amber" style={{ flex: 2 }} aria-label="2% funcionais" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono text-muted-foreground">
          <div>60% · Creme + Areia</div>
          <div>30% · Floresta + Mata</div>
          <div>8% · Sálvia + Limo</div>
          <div>2% · Funcionais</div>
        </div>
      </section>

      {/* O que não fazer (§12) */}
      <section className="space-y-5">
        <div className="eyebrow text-sa-terracotta">O que não fazer</div>
        <h2 className="display-md">Sete violações que comprometem a marca.</h2>
        <ol className="grid gap-3 md:grid-cols-2">
          {NAO_FAZER.map((item, i) => (
            <li
              key={item}
              className="surface p-4 flex gap-3 items-start border-l-2 border-sa-terracotta/60"
            >
              <span className="font-display text-2xl text-sa-terracotta leading-none">
                ×
              </span>
              <span className="text-sm leading-relaxed">{item}</span>
              <span className="ml-auto text-xs font-mono text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ol>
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
