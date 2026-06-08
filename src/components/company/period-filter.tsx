"use client";

import { cn } from "@/lib/utils";

export type Period = "week" | "month" | "quarter";

interface PeriodFilterProps {
  value: Period;
  onChange: (period: Period) => void;
}

const PERIODS: { key: Period; label: string }[] = [
  { key: "week", label: "이번 주" },
  { key: "month", label: "이번 달" },
  { key: "quarter", label: "지난 3개월" },
];

export function PeriodFilter({ value, onChange }: PeriodFilterProps) {
  return (
    <div className="inline-flex items-center gap-1 p-1 bg-muted rounded-xl">
      {PERIODS.map((p) => {
        const active = value === p.key;
        return (
          <button
            key={p.key}
            type="button"
            onClick={() => onChange(p.key)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
              active
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
