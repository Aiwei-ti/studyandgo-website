import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const [totalContent, publishedCount, draftCount, totalMedia] = await Promise.all([
    prisma.content.count(),
    prisma.content.count({ where: { status: "PUBLISHED" } }),
    prisma.content.count({ where: { status: "DRAFT" } }),
    prisma.media.count(),
  ]);

  const recentContent = await prisma.content.findMany({
    orderBy: { updatedAt: "desc" },
    take: 5,
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">仪表盘</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="全部内容" value={totalContent} />
        <StatCard label="已发布" value={publishedCount} color="text-green-600" />
        <StatCard label="草稿" value={draftCount} color="text-yellow-600" />
        <StatCard label="媒体文件" value={totalMedia} />
      </div>

      <h2 className="text-lg font-semibold mb-3">最近更新</h2>
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
        {recentContent.length === 0 ? (
          <p className="p-4 text-[var(--muted)] text-sm">暂无内容</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--primary-light)]">
                <th className="text-left p-3 font-medium">标题</th>
                <th className="text-left p-3 font-medium">类型</th>
                <th className="text-left p-3 font-medium">状态</th>
                <th className="text-left p-3 font-medium">更新</th>
              </tr>
            </thead>
            <tbody>
              {recentContent.map((item) => (
                <tr key={item.id} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--primary-light)]/50">
                  <td className="p-3">{item.title}</td>
                  <td className="p-3 text-[var(--muted)]">{item.type}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      item.status === "PUBLISHED"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                    }`}>
                      {item.status === "PUBLISHED" ? "已发布" : "草稿"}
                    </span>
                  </td>
                  <td className="p-3 text-[var(--muted)]">
                    {new Date(item.updatedAt).toLocaleDateString("zh-CN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color?: string }) {
  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
      <p className="text-xs text-[var(--muted)] mb-1">{label}</p>
      <p className={`text-3xl font-bold ${color || "text-[var(--foreground)]"}`}>{value}</p>
    </div>
  );
}
