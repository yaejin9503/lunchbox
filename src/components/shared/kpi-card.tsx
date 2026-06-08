import { TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  /**
   * Numeric delta vs previous period. When provided, replaces `hint`
   * with an arrow + delta + "지난 주 대비" text.
   */
  delta?: number;
  deltaUnit?: string;
  /**
   * If true, lower delta is "good" (e.g. waste rate down = good).
   * Default false (higher = good).
   */
  invertDelta?: boolean;
  /** Tailwind text color class applied to the value. */
  accent?: string;
  className?: string;
}

export function KpiCard({
  icon: Icon,
  label,
  value,
  hint,
  delta,
  deltaUnit = "",
  invertDelta = false,
  accent = "text-foreground",
  className,
}: KpiCardProps) {
  const showDelta = delta !== undefined;
  const goodDelta = showDelta
    ? invertDelta
      ? delta! < 0
      : delta! > 0
    : false;

  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-4",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <p className={cn("text-xl font-semibold", accent)}>{value}</p>
      {showDelta ? (
        <p
          className={cn(
            "text-xs mt-0.5 inline-flex items-center gap-0.5",
            goodDelta ? "text-emerald-600" : "text-red-600",
          )}
        >
          {goodDelta ? (
            <TrendingUp className="h-3 w-3" />
          ) : (
            <TrendingDown className="h-3 w-3" />
          )}
          {Math.abs(delta!)}
          {deltaUnit} 지난 주 대비
        </p>
      ) : (
        hint && (
          <p className="text-xs text-muted-foreground mt-0.5">{hint}</p>
        )
      )}
    </div>
  );
}
