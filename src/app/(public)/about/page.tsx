export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import MarkdownRenderer from "@/components/markdown/MarkdownRenderer";

export default async function AboutPage() {
  const about = await prisma.content.findFirst({
    where: { type: "PAGE", slug: "about", status: "PUBLISHED" },
  });

  const home = await prisma.content.findFirst({
    where: { type: "PAGE", slug: "home", status: "PUBLISHED" },
  });

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">关于</h1>

      {about && (
        <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] mb-6">
          <MarkdownRenderer content={about.content} />
        </div>
      )}

      {home && (
        <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)]">
          <h2 className="text-lg font-semibold mb-3">关于本站</h2>
          <MarkdownRenderer content={home.content} />
        </div>
      )}

      {!about && !home && (
        <div className="p-8 text-center rounded-xl border border-dashed border-[var(--border)]">
          <p className="text-[var(--muted)]">关于页面暂无内容</p>
          <p className="text-sm text-[var(--muted)] mt-1">
            请在后台管理中创建
          </p>
        </div>
      )}
    </div>
  );
}
