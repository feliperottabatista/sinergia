"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const STEPS = [
  "Identificação",
  "Localização",
  "Atividade & Meio físico",
  "Meio biótico",
  "Socioeconômico",
  "Impactos & Mitigação",
] as const;

export function StudyWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState({
    title: "",
    template: "rapido",
    empreendedor: "",
    cnpj: "",
    atividade: "",
    porte: "pequeno",
    municipio: "",
    estado: "",
    coordenadas: "",
    bacia: "",
    meio_fisico: "",
    meio_biotico: "",
    socioeconomico: "",
    impactos: "",
    mitigacao: "",
  });

  function update<K extends keyof typeof data>(k: K, v: (typeof data)[K]) {
    setData((d) => ({ ...d, [k]: v }));
  }

  async function submit() {
    setSaving(true);
    const res = await fetch("/api/studies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: data.title,
        template: data.template,
        projectData: data,
      }),
    });
    setSaving(false);
    if (res.ok) {
      const { id } = (await res.json()) as { id: string };
      router.push(`/app/estudos/${id}`);
    }
  }

  return (
    <div className="surface p-6 space-y-6">
      <ol className="flex flex-wrap gap-2 text-xs">
        {STEPS.map((s, i) => (
          <li
            key={s}
            className={`px-3 py-1 rounded-full border ${
              i === step
                ? "bg-primary text-primary-foreground border-primary"
                : i < step
                ? "bg-secondary"
                : "text-muted-foreground"
            }`}
          >
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="space-y-3">
          <Field label="Título do estudo">
            <Input value={data.title} onChange={(e) => update("title", e.target.value)} required />
          </Field>
          <Field label="Modelo">
            <select
              className="w-full h-10 rounded-md border bg-background px-3 text-sm"
              value={data.template}
              onChange={(e) => update("template", e.target.value)}
            >
              <option value="rapido">Estudo Simplificado</option>
              <option value="rca">RCA</option>
              <option value="rap">RAP</option>
              <option value="eia_rima">EIA/RIMA</option>
              <option value="pca">PCA</option>
            </select>
          </Field>
          <Field label="Empreendedor">
            <Input value={data.empreendedor} onChange={(e) => update("empreendedor", e.target.value)} />
          </Field>
          <Field label="CNPJ">
            <Input value={data.cnpj} onChange={(e) => update("cnpj", e.target.value)} />
          </Field>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-3">
          <Field label="Município">
            <Input value={data.municipio} onChange={(e) => update("municipio", e.target.value)} />
          </Field>
          <Field label="Estado">
            <Input value={data.estado} onChange={(e) => update("estado", e.target.value)} />
          </Field>
          <Field label="Coordenadas (lat, long)">
            <Input value={data.coordenadas} onChange={(e) => update("coordenadas", e.target.value)} />
          </Field>
          <Field label="Bacia hidrográfica">
            <Input value={data.bacia} onChange={(e) => update("bacia", e.target.value)} />
          </Field>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-3">
          <Field label="Atividade">
            <Input value={data.atividade} onChange={(e) => update("atividade", e.target.value)} />
          </Field>
          <Field label="Porte">
            <select
              className="w-full h-10 rounded-md border bg-background px-3 text-sm"
              value={data.porte}
              onChange={(e) => update("porte", e.target.value)}
            >
              <option value="pequeno">Pequeno</option>
              <option value="medio">Médio</option>
              <option value="grande">Grande</option>
            </select>
          </Field>
          <Field label="Observações sobre meio físico (clima, solos, hidrografia)">
            <Textarea
              rows={4}
              value={data.meio_fisico}
              onChange={(e) => update("meio_fisico", e.target.value)}
            />
          </Field>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-3">
          <Field label="Vegetação e fauna conhecidas">
            <Textarea
              rows={5}
              value={data.meio_biotico}
              onChange={(e) => update("meio_biotico", e.target.value)}
            />
          </Field>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-3">
          <Field label="Aspectos socioeconômicos (população, infraestrutura, comunidades)">
            <Textarea
              rows={5}
              value={data.socioeconomico}
              onChange={(e) => update("socioeconomico", e.target.value)}
            />
          </Field>
        </div>
      )}

      {step === 5 && (
        <div className="space-y-3">
          <Field label="Impactos identificados">
            <Textarea
              rows={4}
              value={data.impactos}
              onChange={(e) => update("impactos", e.target.value)}
            />
          </Field>
          <Field label="Medidas mitigadoras propostas">
            <Textarea
              rows={4}
              value={data.mitigacao}
              onChange={(e) => update("mitigacao", e.target.value)}
            />
          </Field>
        </div>
      )}

      <div className="flex justify-between pt-2">
        <Button
          variant="ghost"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          Voltar
        </Button>
        {step < STEPS.length - 1 ? (
          <Button onClick={() => setStep((s) => s + 1)} disabled={step === 0 && !data.title}>
            Próximo
          </Button>
        ) : (
          <Button onClick={submit} disabled={saving || !data.title}>
            {saving ? "Salvando..." : "Criar estudo"}
          </Button>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
