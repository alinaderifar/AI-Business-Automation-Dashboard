import { cn } from "@/lib/utils";

export function LeadScore({ score, size = "sm" }: { score: number; size?: "sm" | "lg" }) {
  const color =
    score >= 80 ? "text-emerald-400" : score >= 50 ? "text-amber-400" : "text-zinc-500";

  return (
    <div className={cn("flex items-center gap-1.5", size === "lg" && "flex-col gap-0")}>
      <span
        className={cn(
          "font-semibold tabular-nums",
          color,
          size === "lg" ? "text-2xl" : "text-xs"
        )}
      >
        {score}
      </span>
      {size === "lg" ? (
        <span className="text-[10px] text-zinc-500">Lead score</span>
      ) : null}
    </div>
  );
}
