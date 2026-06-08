"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface WeekHeaderProps {
  weekLabel: string;
  onPrevWeek: () => void;
  onNextWeek: () => void;
  onBack: () => void;
}

export function WeekHeader({
  weekLabel,
  onPrevWeek,
  onNextWeek,
  onBack,
}: WeekHeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-background px-4 py-3 border-b border-border">
      <button
        onClick={onBack}
        className="flex items-center justify-center h-10 w-10 -ml-2 rounded-full hover:bg-muted transition-colors"
        aria-label="뒤로 가기"
      >
        <ChevronLeft className="h-6 w-6 text-foreground" />
      </button>
      <div className="flex items-center gap-3">
        <button
          onClick={onPrevWeek}
          className="flex items-center justify-center h-8 w-8 rounded-full hover:bg-muted transition-colors"
          aria-label="이전 주"
        >
          <ChevronLeft className="h-5 w-5 text-muted-foreground" />
        </button>
        <h1 className="text-lg font-semibold text-foreground">{weekLabel}</h1>
        <button
          onClick={onNextWeek}
          className="flex items-center justify-center h-8 w-8 rounded-full hover:bg-muted transition-colors"
          aria-label="다음 주"
        >
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </button>
      </div>
      <div className="w-10" />
    </header>
  );
}
