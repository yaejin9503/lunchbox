"use client";

import { cn } from "@/lib/utils";

export interface TabItem<T extends string = string> {
  key: T;
  label: string;
  count?: number;
}

interface TabBarProps<T extends string = string> {
  tabs: readonly TabItem<T>[];
  value: T;
  onChange: (key: T) => void;
  /**
   * - `pill`: 개별 알약(가로 wrap), 활성=primary-bg.
   *   목록 페이지 헤더의 카테고리 필터에 적합.
   * - `segmented`: muted 배경 박스 안 카드, 활성=card-bg+shadow.
   *   탭 컨테이너에 적합 (iOS segmented control 스타일).
   */
  variant?: "pill" | "segmented";
  className?: string;
}

export function TabBar<T extends string>({
  tabs,
  value,
  onChange,
  variant = "pill",
  className,
}: TabBarProps<T>) {
  if (variant === "segmented") {
    return (
      <div
        className={cn(
          "flex items-center gap-1 p-1 bg-muted rounded-xl",
          className,
        )}
      >
        {tabs.map((t) => {
          const active = value === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => onChange(t.key)}
              className={cn(
                "flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center justify-center gap-1.5",
                active
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
              {t.count !== undefined && (
                <span
                  className={cn(
                    "inline-block px-1.5 rounded-full text-[10px] tabular-nums",
                    active
                      ? "bg-primary/10 text-primary"
                      : "bg-muted-foreground/20 text-muted-foreground",
                  )}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  // pill variant
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {tabs.map((t) => {
        const active = value === t.key;
        return (
          <button
            key={t.key}
            type="button"
            onClick={() => onChange(t.key)}
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80",
            )}
          >
            {t.label}
            {t.count !== undefined && (
              <span
                className={cn(
                  "inline-block px-1.5 rounded-full text-[10px] tabular-nums",
                  active
                    ? "bg-primary-foreground/25 text-primary-foreground"
                    : "bg-muted-foreground/20 text-muted-foreground",
                )}
              >
                {t.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
