export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function HomePage() {
  const recentContent = await prisma.content.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { updatedAt: "desc" },
    take: 6,
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Hero */}
      <section className="mb-16 text-center">
        <h1 className="text-4xl font-bold mb-3">Study & Go</h1>
        <p className="text-lg text-[var(--muted)] max-w-xl mx-auto">
          知识花园 — 学术研究、Wiki 知识、阅读笔记与个人兴趣
        </p>
      </section>

      {/* Section Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
        <SectionCard
          href="/academic"
          title="学术"
          description="论文、课程笔记、研究项目"
          emoji="📚"
        />
        <SectionCard
          href="/wiki"
          title="Wiki 知识库"
          description="政治学概念与实体索引"
          emoji="🧠"
        />
        <SectionCard
          href="/resources"
          title="资源分享"
          description="书库 · 兴趣 · 知识收藏"
          emoji="📖"
        />
        <SectionCard
          href="/blog"
          title="博客"
          description="零散记录与思考"
          emoji="✍️"
        />
        <SectionCard
          href="/about"
          title="关于"
          description="个人简介与联系方式"
          emoji="👤"
        />
        <SectionCard
          href="/admin"
          title="后台管理"
          description="内容管理系统"
          emoji="⚙️"
        />
      </div>

      {/* Recent Updates */}
      {recentContent.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-4">最近更新</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {recentContent.map((item) => {
              const typeToHref: Record<string, string> = {
                PAGE: `/${item.slug === "home" ? "" : item.slug}`,
                PROJECT: `/academic/${item.slug}`,
                WIKI_ENTRY: `/wiki/${item.slug}`,
                BOOK: "/resources",
                INTEREST: "/resources",
                BLOG: `/blog/${item.slug}`,
              };
              const href = typeToHref[item.type] || `/${item.slug}`;
              return (
                <Link
                  key={item.id}
                  href={href}
                  className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)] transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[var(--muted)]">{item.type}</span>
                    <span className="text-xs text-[var(--muted)]">
                      {new Date(item.updatedAt).toLocaleDateString("zh-CN")}
                    </span>
                  </div>
                  <h3 className="font-medium">{item.title}</h3>
                  {item.summary && (
                    <p className="text-sm text-[var(--muted)] mt-1 line-clamp-2">
                      {item.summary}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

function SectionCard({
  href,
  title,
  description,
  emoji,
}: {
  href: string;
  title: string;
  description: string;
  emoji: string;
}) {
  return (
    <Link
      href={href}
      className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)] hover:shadow-sm transition-all group"
    >
      <span className="text-2xl mb-2 block">{emoji}</span>
      <h3 className="font-semibold group-hover:text-[var(--primary)] transition-colors">
        {title}
      </h3>
      <p className="text-sm text-[var(--muted)] mt-1">{description}</p>
    </Link>
  );
}
