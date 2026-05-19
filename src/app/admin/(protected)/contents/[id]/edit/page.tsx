import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import EditContentForm from "./EditContentForm";

export default async function EditContentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const content = await prisma.content.findUnique({ where: { id } });

  if (!content) notFound();

  const tags = content.tags ? JSON.parse(content.tags) : [];

  return (
    <EditContentForm
      id={content.id}
      initialData={{
        title: content.title,
        slug: content.slug,
        type: content.type,
        content: content.content,
        summary: content.summary || "",
        tags: Array.isArray(tags) ? tags.join(", ") : "",
        status: content.status,
      }}
    />
  );
}
