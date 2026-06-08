"use client";

import Image from "next/image";
import { Plus, Vote, Recycle, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";

interface MealData {
  id: string;
  name: string;
  imageUrl?: string;
  hasVote?: boolean;
  hasWaste?: boolean;
}

interface CalendarCellProps {
  date: Date;
  mealType: "lunch" | "dinner";
  meal?: MealData;
  isSelected?: boolean;
  onClick?: () => void;
}

export function CalendarCell({
  date,
  mealType,
  meal,
  isSelected,
  onClick,
}: CalendarCellProps) {
  const isToday = new Date().toDateString() === date.toDateString();

  if (!meal) {
    return (
      <button
        onClick={onClick}
        className={cn(
          "group relative flex flex-col items-center justify-center min-h-[100px] lg:min-h-[120px] p-2 rounded-xl border-2 border-dashed border-muted-foreground/30 hover:border-primary/50 hover:bg-primary/5 transition-all",
          isSelected && "border-primary bg-primary/5"
        )}
      >
        <Plus className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
        <span className="text-xs text-muted-foreground mt-1">등록</span>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative flex flex-col min-h-[100px] lg:min-h-[120px] p-2 rounded-xl border bg-card hover:shadow-md transition-all overflow-hidden",
        isSelected ? "border-primary ring-2 ring-primary/20" : "border-border",
        isToday && "ring-1 ring-primary/30"
      )}
    >
      {/* Meal image */}
      {meal.imageUrl && (
        <div className="relative w-full h-12 lg:h-16 rounded-lg overflow-hidden mb-2">
          <Image
            src={meal.imageUrl}
            alt={meal.name}
            fill
            sizes="(max-width: 1024px) 14vw, 120px"
            className="object-cover"
          />
        </div>
      )}

      {/* Meal name */}
      <p className="text-xs font-medium text-foreground line-clamp-2 text-left flex-1">
        {meal.name}
      </p>

      {/* Edit button on hover */}
      <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-foreground/80 text-background">
          <Pencil className="h-3 w-3" />
        </span>
      </div>

      {/* Footer icons */}
      <div className="flex items-center gap-1 mt-auto pt-1">
        {meal.hasVote && (
          <span className="text-xs" title="투표 진행 중">
            🗳️
          </span>
        )}
        {meal.hasWaste && (
          <span className="text-xs" title="잔반 입력됨">
            ♻️
          </span>
        )}
      </div>
    </button>
  );
}
