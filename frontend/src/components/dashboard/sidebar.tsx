"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Bot,
  Inbox,
  LayoutDashboard,
  Plug,
  Target,
  Users,
  Workflow,
} from "lucide-react";
import { useRole } from "@/contexts/role-context";
import { RoleSwitcher } from "@/components/dashboard/role-switcher";
import { filterNavByRole } from "@/lib/roles";
import { conversations, navItems } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Inbox,
  Target,
  Workflow,
  Users,
  BookOpen,
  Plug,
};

export function Sidebar() {
  const pathname = usePathname();
  const { role } = useRole();
  const items = filterNavByRole(navItems, role);
  const unreadCount = conversations.filter((c) => c.unread).length;

  return (
    <aside className="flex h-full w-60 flex-col border-r border-zinc-800/80 bg-zinc-950">
      <div className="flex items-center gap-2.5 border-b border-zinc-800/80 px-4 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 shadow-lg shadow-violet-600/20">
          <Bot className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-zinc-100">OpsAI</p>
          <p className="text-[10px] text-zinc-500">Customer Operations</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        {items.map((item) => {
          const Icon = icons[item.icon] ?? LayoutDashboard;
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const badge =
            item.href === "/dashboard/inbox" ? unreadCount : ("badge" in item ? item.badge : null);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-violet-600/15 text-violet-200"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
              )}
            >
              <Icon className={cn("h-4 w-4 shrink-0", active && "text-violet-400")} />
              <span className="flex-1">{item.label}</span>
              {badge ? (
                <span className="rounded-full bg-violet-600 px-1.5 py-0.5 text-[10px] font-medium text-white">
                  {badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-zinc-800/80 p-3">
        <RoleSwitcher />
      </div>
    </aside>
  );
}
