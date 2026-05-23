import { requireUser } from "@/lib/session";
import { searchLibrary, listLibraryFacets } from "@/lib/library/search";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const runtime = "edge";

export const metadata = { title: "Biblioteca técnica" };

export default async function LibraryPage({
  searchParams,
}: {
  searchParams: { q?: string; agency?: string; type?: string; topic?: string };
}) {
  await requireUser();
  const [docs, facets] = await Promise.all([
    searchLibrary(searchParams),
    listLibraryFacets(),
  ]);

  return (
    <div className="space-y-6 max-w-6xl">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Biblioteca técnica</h1>
        <p className="text-sm text-muted-foreground">
          Normas, resoluções, instruções normativas e modelos de uso recorrente.
        </p>
      </header>

      <form className="surface p-4 grid gap-3 md:grid-cols-[2fr_1fr_1fr_1fr_auto] items-end">
        <div>
          <label className="text-xs font-medium">Buscar</label>
          <Input name="q" defaultValue={searchParams.q} placeholder="CONAMA 357, fauna, RCA..." />
        </div>
        <div>
          <label className="text-xs font-medium">Órgão</label>
          <select name="agency" defaultValue={searchParams.agency ?? ""} className="w-full h-10 rounded-md border bg-background px-3 text-sm">
            <option value="">Todos</option>
            {facets.agencies.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium">Tipo</label>
          <select name="type" defaultValue={searchParams.type ?? ""} className="w-full h-10 rounded-md border bg-background px-3 text-sm">
            <option value="">Todos</option>
            {facets.types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium">Tema</label>
          <select name="topic" defaultValue={searchParams.topic ?? ""} className="w-full h-10 rounded-md border bg-background px-3 text-sm">
            <option value="">Todos</option>
            {facets.topics.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <Button type="submit">Filtrar</Button>
      </form>

      <div className="grid gap-3 md:grid-cols-2">
        {docs.length === 0 && (
          <p className="text-sm text-muted-foreground">Nenhum documento encontrado.</p>
        )}
        {docs.map((d) => (
          <Card key={d.id}>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">{d.title}</CardTitle>
                <Badge variant="outline">{d.type}</Badge>
              </div>
              <CardDescription>
                {d.agency} · {d.topic} · {d.reference}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="text-muted-foreground">{d.summary}</p>
              <div className="flex flex-wrap gap-1">
                {d.tags.map((t) => (
                  <Badge key={t} variant="secondary">{t}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
