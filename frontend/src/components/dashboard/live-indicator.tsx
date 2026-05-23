import { Radio } from "lucide-react";
import { cn } from "@/lib/utils";

export function LiveIndicator({
  status,
}: {
  status: "connected" | "disconnected" | "unavailable";
}) {
  const config = {
    connected: {
      label: "Live",
      className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
      dot: "bg-emerald-500 animate-pulse",
    },
    disconnected: {
      label: "Connecting…",
      className: "border-amber-500/30 bg-amber-500/10 text-amber-400",
      dot: "bg-amber-500",
    },
    unavailable: {
      label: "Live off",
      className: "border-zinc-700 bg-zinc-800/80 text-zinc-500",
      dot: "bg-zinc-600",
    },
  }[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[10px] font-medium",
        config.className
      )}
      title={
        status === "unavailable"
          ? "Add Pusher keys to enable live inbox updates"
          : "Realtime inbox via Pusher"
      }
    >
      <Radio className="h-3 w-3" />
      <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
      {config.label}
    </span>
  );
}
