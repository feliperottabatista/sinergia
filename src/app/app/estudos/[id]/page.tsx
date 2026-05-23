import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { findTemplate } from "@/lib/studies/templates";
import { StudyEditor } from "./study-editor";

export const runtime = "edge";

export default async function StudyDetailPage({ params }: { params: { id: string } }) {
  const user = await requireUser();
  const study = await prisma.study.findFirst({
    where: { id: params.id, userId: user.id },
    include: { sections: { orderBy: { order: "asc" } } },
  });
  if (!study) notFound();
  const template = findTemplate(study.template);
  return (
    <StudyEditor
      studyId={study.id}
      title={study.title}
      template={study.template}
      templateTitle={template?.title ?? study.template}
      sections={template?.sections ?? []}
      existingSections={study.sections.map((s) => ({
        key: s.key,
        title: s.title,
        content: s.content,
      }))}
    />
  );
}
