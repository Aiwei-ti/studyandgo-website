export default function AdminSettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">站点设置</h1>
      <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)]">
        <p className="text-[var(--muted)]">
          站点设置功能开发中。当前配置可通过环境变量修改。
        </p>
        <ul className="mt-3 text-sm text-[var(--muted)] space-y-1">
          <li><code className="bg-[var(--primary-light)] px-1.5 py-0.5 rounded text-xs">NEXTAUTH_SECRET</code> — 认证密钥</li>
          <li><code className="bg-[var(--primary-light)] px-1.5 py-0.5 rounded text-xs">NEXTAUTH_URL</code> — 站点 URL</li>
        </ul>
      </div>
    </div>
  );
}
