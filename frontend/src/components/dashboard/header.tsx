"use client";

import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DataSourceBadge } from "@/components/dashboard/data-source-badge";
import { useAuth } from "@/contexts/auth-context";
import { roleConfig } from "@/lib/roles";
import type { DataSource } from "@/lib/api";

interface HeaderProps {
  title: string;
  description?: string;
  dataSource?: DataSource;
  loading?: boolean;
}

export function Header({ title, description, dataSource, loading }: HeaderProps) {
  const { user, role } = useAuth();
  const initials =
    user?.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? roleConfig[role].initials;

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-zinc-800/80 bg-zinc-950/80 px-6 backdrop-blur">
      <div className="flex min-w-0 items-center gap-3">
        <div>
          <h1 className="text-base font-semibold text-zinc-100">{title}</h1>
          {description ? (
            <p className="text-xs text-zinc-500">{description}</p>
          ) : null}
        </div>
        {dataSource && !loading ? <DataSourceBadge source={dataSource} /> : null}
        {loading ? (
          <span className="text-[10px] text-zinc-600">Syncing…</span>
        ) : null}
      </div>
      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
          <Input className="w-64 pl-8" placeholder="Search customers, chats..." />
        </div>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-violet-500" />
        </Button>
        <Avatar>
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
