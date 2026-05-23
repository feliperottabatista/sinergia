"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ObsidianButton } from "./obsidian-button";
import { NotionButton } from "./notion-button";

interface SectionDef { key: string; title: string; hint: string }
interface ExistingSection { key: string; title: string; content: string }

export function StudyEditor({
  studyId,
  title,
  template,
  templateTitle,
  sections,
  existingSections,
}: {
  studyId: string;
  title: string;
  template: string;
  templateTitle: string;
  sections: SectionDef[];
  existingSections: ExistingSection[];
}) {
  const router = useRouter();
  const initialMap = Object.fromEntries(existingSections.map((s) => [s.key, s.content]));
  const [content, setContent] = useState<Record<string, string>>(initialMap);
  const [busy, setBusy] = useState<string | null>(null);

  async function generate(sectionKey: string) {
    setBusy(sectionKey);
    const res = await fetch(`/api/studies/${studyId}/sections`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sectionKey }),
    });
    setBusy(null);
    if (res.ok) {
      const data = (await res.json()) as { content?: string };
      setContent((c) => ({ ...c, [sectionKey]: data.content ?? "" }));
    }
  }

  async function saveSection(sectionKey: string, sectionTitle: string) {
    await fetch(`/api/studies/${studyId}/sections`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sectionKey, title: sectionTitle, content: content[sectionKey] ?? "" }),
    });
    router.refresh();
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="text-sm text-muted-foreground">Modelo: {templateTitle}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button asChild variant="outline">
            <a href={`/api/studies/${studyId}/export?format=md`}>Exportar .md</a>
          </Button>
          <Button asChild variant="outline">
            <a href={`/api/studies/${studyId}/export?format=docx`}>Exportar .docx</a>
          </Button>
          <ObsidianButton studyId={studyId} studyTitle={title} />
          <NotionButton studyId={studyId} />
        </div>
      </header>

      <div className="space-y-4">
        {sections.map((s) => (
          <Card key={s.key}>
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <CardTitle className="text-base">{s.title}</CardTitle>
                  <CardDescription>{s.hint}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => generate(s.key)}
                    disabled={busy === s.key}
                  >
                    {busy === s.key ? "Gerando..." : "Gerar com IA"}
                  </Button>
                  <Button size="sm" onClick={() => saveSection(s.key, s.title)}>
                    Salvar
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                rows={8}
                value={content[s.key] ?? ""}
                onChange={(e) => setContent({ ...content, [s.key]: e.target.value })}
                placeholder="Conteúdo da seção em markdown..."
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
