"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bot,
  FileSearch,
  FolderTree,
  Library,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/marketing/brand-mark";

const STORAGE_KEY = "sa.onboarding.seen.v1";

const STEPS = [
  {
    icon: Sparkles,
    title: "Bem-vinda à Sinergia",
    body: "Plataforma de consultoria ambiental com inteligência artificial — agentes especialistas, análise de documentos, construção assistida de estudos. A IA apoia o consultor; a assinatura técnica continua sendo sua.",
  },
  {
    icon: Bot,
    title: "10 agentes especialistas",
    body: "Cada agente tem prompt próprio, fontes regulatórias permitidas e limitações explícitas. Comece pelo Geral Ambiental se a dúvida for ampla, ou vá direto ao especialista da área.",
    cta: { label: "Abrir catálogo de agentes", href: "/app/agentes" },
  },
  {
    icon: FileSearch,
    title: "Análise de documentos",
    body: "Suba PDF, DOCX, CSV ou TXT até 25 MB. A plataforma extrai o texto, gera um resumo, lista pontos críticos por severidade e monta um checklist de conformidade interativo.",
    cta: { label: "Subir o primeiro arquivo", href: "/app/arquivos" },
  },
  {
    icon: FolderTree,
    title: "Construtor de estudos",
    body: "Wizard em etapas para LAS, RAS, PCA, RAPP e EIA/RIMA. Gera seções com apoio de IA e exporta em Markdown, DOCX ou Obsidian — para você revisar, ajustar e responsabilizar via TRT.",
    cta: { label: "Começar um estudo", href: "/app/estudos/novo" },
  },
  {
    icon: MessageCircle,
    title: "WhatsApp + Obsidian",
    body: "Clientes podem conversar pelo WhatsApp direto com os agentes (Plano Escala). Estudos vão para o Obsidian com frontmatter pronto — para você organizar no seu vault de cliente.",
  },
] as const;

export function Onboarding({ userName }: { userName: string }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        // pequeno delay para evitar flash logo no carregamento
        const t = window.setTimeout(() => setOpen(true), 400);
        return () => window.clearTimeout(t);
      }
    } catch {
      // ignora
    }
  }, []);

  function dismiss() {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, new Date().toISOString());
    } catch {
      // ignora
    }
  }

  if (!open) return null;

  const Step = STEPS[step];
  const isLast = step === STEPS.length - 1;
  const isFirst = step === 0;

  return (
    <div
      className="fixed inset-0 z-[55] grid place-items-center bg-sa-charcoal/40 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="surface relative max-w-lg w-full p-6 md:p-8 shadow-2xl animate-slide-up">
        <button
          type="button"
          onClick={dismiss}
          className="absolute top-3 right-3 h-8 w-8 rounded-md text-muted-foreground hover:bg-secondary inline-flex items-center justify-center"
          aria-label="Pular tour"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <BrandMark className="h-8 w-8" />
          <div className="eyebrow">Tour rápido · {step + 1}/{STEPS.length}</div>
        </div>

        <div className="flex items-start gap-4 mb-4">
          <span className="h-12 w-12 shrink-0 rounded-md bg-sa-paper-soft dark:bg-sa-mata/20 grid place-items-center text-sa-mata dark:text-sa-lichen">
            <Step.icon className="h-5 w-5" />
          </span>
          <div className="space-y-2">
            <h2 className="display-md leading-tight">
              {isFirst ? `${Step.title}, ${userName.split(" ")[0]}.` : Step.title}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {Step.body}
            </p>
          </div>
        </div>

        {"cta" in Step && Step.cta && (
          <div className="mt-5">
            <Link
              href={Step.cta.href}
              onClick={dismiss}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sa-mata dark:text-sa-lichen hover:underline"
            >
              {Step.cta.label} →
            </Link>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={dismiss}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Pular tour
          </button>
          <div className="flex items-center gap-2">
            {STEPS.map((_, i) => (
              <span
                key={i}
                className={
                  i === step
                    ? "h-1.5 w-6 rounded-full bg-sa-mata dark:bg-sa-lichen transition-all"
                    : "h-1.5 w-1.5 rounded-full bg-sa-sand"
                }
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            {!isFirst && (
              <Button variant="ghost" size="sm" onClick={() => setStep(step - 1)}>
                Voltar
              </Button>
            )}
            {isLast ? (
              <Button size="sm" onClick={dismiss}>
                Começar
              </Button>
            ) : (
              <Button size="sm" onClick={() => setStep(step + 1)}>
                Próximo
              </Button>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground border-t border-sa-sand/60 pt-3">
          <Library className="h-3 w-3" />
          também temos uma biblioteca técnica viva — CONAMA, IBAMA, ABNT
        </div>
      </div>
    </div>
  );
}
