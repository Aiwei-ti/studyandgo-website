"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const navItems = [
  { href: "/admin", label: "仪表盘", icon: "📊" },
  { href: "/admin/contents", label: "内容管理", icon: "📝" },
  { href: "/admin/comments", label: "留言管理", icon: "💬" },
  { href: "/admin/contents/new", label: "新建内容", icon: "➕" },
  { href: "/admin/media", label: "媒体库", icon: "🖼️" },
  { href: "/admin/settings", label: "站点设置", icon: "⚙️" },
];

export default function AdminSidebar({ user }: { user: any }) {
  const pathname = usePathname();

  return (
    <aside className="w-56 border-r border-[var(--border)] bg-[var(--card)] flex flex-col shrink-0">
      <div className="p-4 border-b border-[var(--border)]">
        <Link href="/admin" className="text-lg font-bold text-[var(--primary)]">
          Study & Go
        </Link>
        <p className="text-xs text-[var(--muted)] mt-0.5">后台管理</p>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-[var(--primary-light)] text-[var(--primary)] font-medium"
                  : "hover:bg-[var(--primary-light)] text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[var(--border)]">
        <div className="text-xs text-[var(--muted)] mb-2 truncate">
          {user.name || user.email}
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="text-xs text-red-500 hover:text-red-600 transition-colors"
        >
          退出登录
        </button>
      </div>
    </aside>
  );
}
