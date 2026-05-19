export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import MarkdownRenderer from "@/components/markdown/MarkdownRenderer";

export default async function ResourcesPage() {
  const books = await prisma.content.findMany({
    where: { type: "BOOK", status: "PUBLISHED" },
    orderBy: [{ order: "asc" }, { title: "asc" }],
  });

  const interests = await prisma.content.findMany({
    where: { type: "INTEREST", status: "PUBLISHED" },
    orderBy: { order: "asc" },
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">资源分享</h1>
      <p className="text-[var(--muted)] mb-8">书库与兴趣 — 知识收藏与平行宇宙</p>

      {/* Books Section */}
      <h2 className="text-xl font-semibold mb-4">📖 书库</h2>
      {books.length === 0 ? (
        <p className="text-[var(--muted)] text-sm mb-8">暂无书籍</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {books.map((book) => (
            <div
              key={book.id}
              className="p-5 rounded-xl border border-[var(--border)] bg-[var(--card)]"
            >
              <h3 className="font-semibold mb-1">{book.title}</h3>
              {book.summary && (
                <p className="text-sm text-[var(--muted)] mb-2">{book.summary}</p>
              )}
              <div className="text-sm prose prose-sm">
                <MarkdownRenderer content={book.content} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Interests Section */}
      {interests.length > 0 && (
        <>
          <h2 className="text-xl font-semibold mb-4">🚀 兴趣</h2>
          <div className="grid gap-6">
            {interests.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)]"
              >
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                {item.summary && (
                  <p className="text-sm text-[var(--muted)] mb-4">{item.summary}</p>
                )}
                <div className="prose">
                  <MarkdownRenderer content={item.content} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {books.length === 0 && interests.length === 0 && (
        <div className="p-8 text-center rounded-xl border border-dashed border-[var(--border)]">
          <p className="text-[var(--muted)]">资源分享暂无内容</p>
          <p className="text-sm text-[var(--muted)] mt-1">
            请在后台管理中新建书籍或兴趣条目
          </p>
        </div>
      )}
    </div>
  );
}
