import { Database, Wifi } from "lucide-react";
import type { DataSource } from "@/lib/api";
import { cn } from "@/lib/utils";

export function DataSourceBadge({
  source,
  className,
}: {
  source: DataSource;
  className?: string;
}) {
  const isApi = source === "api";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-medium",
        isApi
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
          : "border-zinc-700 bg-zinc-800/80 text-zinc-500",
        className
      )}
      title={
        isApi
          ? "Live data from Laravel API"
          : "Demo mock data (start Laravel API to connect)"
      }
    >
      {isApi ? <Wifi className="h-3 w-3" /> : <Database className="h-3 w-3" />}
      {isApi ? "Laravel API" : "Mock data"}
    </span>
  );
}
