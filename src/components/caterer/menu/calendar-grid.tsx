"use client";

import { CalendarCell } from "./calendar-cell";
import { cn } from "@/lib/utils";

interface MealData {
  id: string;
  name: string;
  imageUrl?: string;
  hasVote?: boolean;
  hasWaste?: boolean;
}

interface DayMeals {
  date: Date;
  lunch?: MealData;
  dinner?: MealData;
}

interface CalendarGridProps {
  weekDays: DayMeals[];
  selectedDate?: Date;
  selectedMealType?: "lunch" | "dinner";
  onCellClick: (date: Date, mealType: "lunch" | "dinner") => void;
}

const dayNames = ["월", "화", "수", "목", "금", "토", "일"];

export function CalendarGrid({
  weekDays,
  selectedDate,
  selectedMealType,
  onCellClick,
}: CalendarGridProps) {
  const isToday = (date: Date) => new Date().toDateString() === date.toDateString();

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden">
      {/* Drag hint */}
      <div className="px-4 py-2 bg-muted/50 border-b border-border text-xs text-muted-foreground flex items-center gap-2">
        <span className="inline-flex items-center gap-1">
          💡 <span className="hidden sm:inline">드래그하여 다음 날로 식단을 복제할 수 있습니다</span>
          <span className="sm:hidden">셀을 탭하여 식단을 편집하세요</span>
        </span>
      </div>

      {/* Desktop grid view */}
      <div className="hidden lg:block">
        {/* Header row with day names */}
        <div className="grid grid-cols-7 border-b border-border">
          {weekDays.map((day, idx) => (
            <div
              key={idx}
              className={cn(
                "px-2 py-3 text-center border-r border-border last:border-r-0",
                isToday(day.date) && "bg-primary/5"
              )}
            >
              <span className="text-xs text-muted-foreground">{dayNames[idx]}</span>
              <p className={cn(
                "text-sm font-semibold mt-0.5",
                isToday(day.date) && "text-primary"
              )}>
                {day.date.getDate()}
              </p>
            </div>
          ))}
        </div>

        {/* Lunch row */}
        <div className="grid grid-cols-7 border-b border-border">
          <div className="col-span-7 grid grid-cols-[auto_1fr]">
            <div className="w-12 flex items-center justify-center bg-muted/30 border-r border-border">
              <span className="text-xs font-medium text-muted-foreground -rotate-90 whitespace-nowrap">
                중식
              </span>
            </div>
            <div className="grid grid-cols-7">
              {weekDays.map((day, idx) => (
                <div key={idx} className="p-2 border-r border-border last:border-r-0">
                  <CalendarCell
                    date={day.date}
                    mealType="lunch"
                    meal={day.lunch}
                    isSelected={
                      selectedDate?.toDateString() === day.date.toDateString() &&
                      selectedMealType === "lunch"
                    }
                    onClick={() => onCellClick(day.date, "lunch")}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dinner row */}
        <div className="grid grid-cols-7">
          <div className="col-span-7 grid grid-cols-[auto_1fr]">
            <div className="w-12 flex items-center justify-center bg-muted/30 border-r border-border">
              <span className="text-xs font-medium text-muted-foreground -rotate-90 whitespace-nowrap">
                석식
              </span>
            </div>
            <div className="grid grid-cols-7">
              {weekDays.map((day, idx) => (
                <div key={idx} className="p-2 border-r border-border last:border-r-0">
                  <CalendarCell
                    date={day.date}
                    mealType="dinner"
                    meal={day.dinner}
                    isSelected={
                      selectedDate?.toDateString() === day.date.toDateString() &&
                      selectedMealType === "dinner"
                    }
                    onClick={() => onCellClick(day.date, "dinner")}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile vertical list */}
      <div className="lg:hidden divide-y divide-border">
        {weekDays.map((day, idx) => (
          <div key={idx} className={cn("p-3", isToday(day.date) && "bg-primary/5")}>
            <div className="flex items-center gap-2 mb-3">
              <span className={cn(
                "text-sm font-semibold",
                isToday(day.date) && "text-primary"
              )}>
                {day.date.getMonth() + 1}/{day.date.getDate()}
              </span>
              <span className="text-xs text-muted-foreground">({dayNames[idx]})</span>
              {isToday(day.date) && (
                <span className="text-xs bg-primary text-primary-foreground px-1.5 py-0.5 rounded">오늘</span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="text-xs text-muted-foreground mb-1">중식</p>
                <CalendarCell
                  date={day.date}
                  mealType="lunch"
                  meal={day.lunch}
                  isSelected={
                    selectedDate?.toDateString() === day.date.toDateString() &&
                    selectedMealType === "lunch"
                  }
                  onClick={() => onCellClick(day.date, "lunch")}
                />
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">석식</p>
                <CalendarCell
                  date={day.date}
                  mealType="dinner"
                  meal={day.dinner}
                  isSelected={
                    selectedDate?.toDateString() === day.date.toDateString() &&
                    selectedMealType === "dinner"
                  }
                  onClick={() => onCellClick(day.date, "dinner")}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
