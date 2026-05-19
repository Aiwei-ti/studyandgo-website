export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function WikiPage() {
  const entries = await prisma.content.findMany({
    where: { type: "WIKI_ENTRY", status: "PUBLISHED" },
    orderBy: [{ order: "asc" }, { title: "asc" }],
  });

  const concepts = entries.filter((e) => !e.tags || !e.tags.includes("entity"));
  const entities = entries.filter((e) => e.tags?.includes("entity"));

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">Wiki 知识库</h1>
      <p className="text-[var(--muted)] mb-8">政治学概念、人物与文献来源</p>

      {entries.length === 0 ? (
        <div className="p-8 text-center rounded-xl border border-dashed border-[var(--border)]">
          <p className="text-[var(--muted)]">Wiki 知识库暂无条目</p>
          <p className="text-sm text-[var(--muted)] mt-1">
            请在后台管理中新建 Wiki 条目
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-semibold mb-3">概念</h2>
            <div className="space-y-2">
              {concepts.map((entry) => (
                <Link
                  key={entry.id}
                  href={`/wiki/${entry.slug}`}
                  className="block p-3 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)] transition-colors"
                >
                  <h3 className="font-medium text-sm">{entry.title}</h3>
                  {entry.summary && (
                    <p className="text-xs text-[var(--muted)] mt-0.5 line-clamp-1">
                      {entry.summary}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-3">实体 / 人物</h2>
            <div className="space-y-2">
              {entities.map((entry) => (
                <Link
                  key={entry.id}
                  href={`/wiki/${entry.slug}`}
                  className="block p-3 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)] transition-colors"
                >
                  <h3 className="font-medium text-sm">{entry.title}</h3>
                  {entry.summary && (
                    <p className="text-xs text-[var(--muted)] mt-0.5 line-clamp-1">
                      {entry.summary}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
