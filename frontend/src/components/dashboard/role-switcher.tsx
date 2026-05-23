"use client";

import { ChevronDown, Shield } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useRole } from "@/contexts/role-context";
import { roleConfig, type UserRole } from "@/lib/roles";
import { cn } from "@/lib/utils";

const roles: UserRole[] = ["admin", "support", "sales"];

export function RoleSwitcher() {
  const { role, setRole } = useRole();
  const current = roleConfig[role];

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2.5 text-left transition-colors hover:border-zinc-700 hover:bg-zinc-900"
        >
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-xs font-medium text-zinc-300">
              <Shield className="h-3.5 w-3.5 text-violet-400" />
              {current.label}
            </p>
            <p className="mt-0.5 truncate text-[10px] text-zinc-500">
              {current.description}
            </p>
          </div>
          <ChevronDown className="h-4 w-4 shrink-0 text-zinc-600" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="z-50 min-w-[200px] rounded-lg border border-zinc-800 bg-zinc-900 p-1 shadow-xl"
          sideOffset={6}
          align="start"
        >
          {roles.map((r) => (
            <DropdownMenu.Item
              key={r}
              className={cn(
                "cursor-pointer rounded-md px-3 py-2 text-xs outline-none",
                role === r
                  ? "bg-violet-600/15 text-violet-200"
                  : "text-zinc-400 focus:bg-zinc-800 focus:text-zinc-200"
              )}
              onSelect={() => setRole(r)}
            >
              <p className="font-medium">{roleConfig[r].label}</p>
              <p className="mt-0.5 text-[10px] text-zinc-600">
                {roleConfig[r].description}
              </p>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
