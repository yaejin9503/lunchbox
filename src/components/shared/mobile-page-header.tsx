"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobilePageHeaderProps {
  title: string;
  /** Default true. Set false for bottom-tab destinations like /board. */
  showBack?: boolean;
  /** Default `back` (←). Use `x` for modal/sheet-like pages (e.g. write). */
  closeIcon?: "back" | "x";
  /** Inline content after title (count badge, etc.). */
  badge?: React.ReactNode;
  /** Element rendered at the right end of the title row. */
  rightAction?: React.ReactNode;
  /** Extra row(s) below the title (filter chips, sub-tabs, etc.). Stays sticky. */
  children?: React.ReactNode;
  className?: string;
}

export function MobilePageHeader({
  title,
  showBack = true,
  closeIcon = "back",
  badge,
  rightAction,
  children,
  className,
}: MobilePageHeaderProps) {
  const router = useRouter();
  const Icon = closeIcon === "x" ? X : ArrowLeft;

  return (
    <header
      className={cn(
        "sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border",
        className,
      )}
    >
      <div className="flex items-center h-14 px-2">
        {showBack ? (
          <button
            type="button"
            onClick={() => router.back()}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label={closeIcon === "x" ? "닫기" : "뒤로"}
          >
            <Icon className="h-5 w-5" />
          </button>
        ) : (
          <div className="w-4" aria-hidden />
        )}
        <h1 className="ml-1 flex-1 text-base font-semibold inline-flex items-baseline gap-1.5">
          {title}
          {badge}
        </h1>
        {rightAction && <div className="mr-2">{rightAction}</div>}
      </div>
      {children}
    </header>
  );
}
