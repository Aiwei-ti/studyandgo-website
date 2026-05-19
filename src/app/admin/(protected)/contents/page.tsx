import { prisma } from "@/lib/prisma";
import Link from "next/link";
import ContentDeleteButton from "@/components/admin/ContentDeleteButton";
import { contentTypes } from "@/lib/markdown";

export default async function AdminContentsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; status?: string }>;
}) {
  const { type, status } = await searchParams;

  const where: any = {};
  if (type) where.type = type;
  if (status) where.status = status;

  const contents = await prisma.content.findMany({
    where,
    orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">内容管理</h1>
        <Link
          href="/admin/contents/new"
          className="px-4 py-2 rounded-lg bg-[var(--primary)] text-white text-sm hover:opacity-90 transition-opacity"
        >
          ＋ 新建内容
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <Link
          href="/admin/contents"
          className={`px-3 py-1.5 rounded-lg text-sm border ${
            !type && !status
              ? "bg-[var(--primary)] text-white border-[var(--primary)]"
              : "border-[var(--border)] hover:bg-[var(--primary-light)]"
          }`}
        >
          全部
        </Link>
        {contentTypes.map((ct) => (
          <Link
            key={ct.value}
            href={`/admin/contents?type=${ct.value}`}
            className={`px-3 py-1.5 rounded-lg text-sm border ${
              type === ct.value
                ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                : "border-[var(--border)] hover:bg-[var(--primary-light)]"
            }`}
          >
            {ct.label}
          </Link>
        ))}
      </div>

      {/* Content Table */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
        {contents.length === 0 ? (
          <p className="p-6 text-[var(--muted)] text-sm text-center">
            暂无内容，去{" "}
            <Link href="/admin/contents/new" className="text-[var(--primary)] underline">
              新建
            </Link>{" "}
            一个吧
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--primary-light)]">
                <th className="text-left p-3 font-medium">标题</th>
                <th className="text-left p-3 font-medium">类型</th>
                <th className="text-left p-3 font-medium">状态</th>
                <th className="text-left p-3 font-medium">Slug</th>
                <th className="text-left p-3 font-medium">更新</th>
                <th className="text-right p-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {contents.map((item) => {
                const typeLabel = contentTypes.find((ct) => ct.value === item.type)?.label || item.type;
                return (
                  <tr key={item.id} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--primary-light)]/30">
                    <td className="p-3 font-medium">{item.title}</td>
                    <td className="p-3 text-[var(--muted)] text-xs">{typeLabel}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        item.status === "PUBLISHED"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                      }`}>
                        {item.status === "PUBLISHED" ? "已发布" : "草稿"}
                      </span>
                    </td>
                    <td className="p-3 text-[var(--muted)] text-xs font-mono">{item.slug}</td>
                    <td className="p-3 text-[var(--muted)] text-xs">
                      {new Date(item.updatedAt).toLocaleString("zh-CN")}
                    </td>
                    <td className="p-3 text-right">
                      <Link
                        href={`/admin/contents/${item.id}/edit`}
                        className="text-xs text-[var(--primary)] hover:underline mr-3"
                      >
                        编辑
                      </Link>
                      <ContentDeleteButton id={item.id} title={item.title} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
