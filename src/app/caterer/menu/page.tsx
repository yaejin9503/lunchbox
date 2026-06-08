"use client";

import { useState, useMemo } from "react";
import { CatererSidebar, CatererMobileNav } from "@/components/caterer/caterer-sidebar";
import { CalendarHeader } from "@/components/caterer/menu/calendar-header";
import { CalendarGrid } from "@/components/caterer/menu/calendar-grid";
import { MealDetailPanel } from "@/components/caterer/menu/meal-detail-panel";

// Mock data
const mockMeals: Record<string, { lunch?: MealData; dinner?: MealData }> = {
  "2025-06-02": {
    lunch: {
      id: "1",
      name: "제육볶음 정식",
      imageUrl: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=200&h=200&fit=crop",
      menuItems: ["제육볶음", "된장찌개", "계란찜", "배추김치", "쌀밥"],
      targetCompanies: ["삼성전자", "네이버", "카카오"],
      hasVote: true,
    },
    dinner: {
      id: "2",
      name: "돈까스 정식",
      imageUrl: "https://images.unsplash.com/photo-1604908177453-7462950a6a3b?w=200&h=200&fit=crop",
      menuItems: ["돈까스", "우동", "샐러드", "단무지"],
      targetCompanies: ["삼성전자"],
      hasWaste: true,
    },
  },
  "2025-06-03": {
    lunch: {
      id: "3",
      name: "비빔밥",
      imageUrl: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=200&h=200&fit=crop",
      menuItems: ["비빔밥", "미역국", "김치"],
      targetCompanies: ["네이버", "카카오"],
    },
  },
  "2025-06-04": {
    lunch: {
      id: "4",
      name: "김치찌개 정식",
      imageUrl: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=200&h=200&fit=crop",
      menuItems: ["김치찌개", "계란말이", "멸치볶음", "쌀밥"],
      targetCompanies: ["삼성전자", "네이버"],
      hasWaste: true,
    },
    dinner: {
      id: "5",
      name: "치킨마요 덮밥",
      imageUrl: "https://images.unsplash.com/photo-1604908177453-7462950a6a3b?w=200&h=200&fit=crop",
      menuItems: ["치킨마요 덮밥", "미소국"],
      targetCompanies: ["카카오"],
    },
  },
  "2025-06-05": {
    lunch: {
      id: "6",
      name: "갈비탕",
      imageUrl: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=200&h=200&fit=crop",
      menuItems: ["갈비탕", "깍두기", "파절이", "쌀밥"],
      targetCompanies: ["삼성전자", "네이버", "카카오"],
      hasVote: true,
    },
  },
  "2025-06-06": {
    lunch: {
      id: "7",
      name: "순두부찌개",
      imageUrl: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=200&h=200&fit=crop",
      menuItems: ["순두부찌개", "잡채", "오이무침", "쌀밥"],
      targetCompanies: ["삼성전자"],
    },
  },
};

interface MealData {
  id: string;
  name: string;
  imageUrl?: string;
  menuItems: string[];
  targetCompanies: string[];
  hasVote?: boolean;
  hasWaste?: boolean;
}

function getMonday(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export default function CatererMenuPage() {
  const [weekStart, setWeekStart] = useState(() => getMonday(new Date()));
  const [viewMode, setViewMode] = useState<"week" | "month" | "list">("week");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedMealType, setSelectedMealType] = useState<"lunch" | "dinner" | null>(null);

  // Generate week days
  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(weekStart);
      date.setDate(date.getDate() + i);
      const dateKey = date.toISOString().split("T")[0];
      const meals = mockMeals[dateKey] || {};
      return {
        date,
        lunch: meals.lunch,
        dinner: meals.dinner,
      };
    });
  }, [weekStart]);

  const handlePrevWeek = () => {
    const newDate = new Date(weekStart);
    newDate.setDate(newDate.getDate() - 7);
    setWeekStart(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(weekStart);
    newDate.setDate(newDate.getDate() + 7);
    setWeekStart(newDate);
  };

  const handleCellClick = (date: Date, mealType: "lunch" | "dinner") => {
    setSelectedDate(date);
    setSelectedMealType(mealType);
  };

  const handleClosePanel = () => {
    setSelectedDate(null);
    setSelectedMealType(null);
  };

  const selectedMeal = useMemo(() => {
    if (!selectedDate || !selectedMealType) return undefined;
    const dateKey = selectedDate.toISOString().split("T")[0];
    const meals = mockMeals[dateKey];
    return meals?.[selectedMealType];
  }, [selectedDate, selectedMealType]);

  return (
    <div className="min-h-screen bg-background flex">
      <CatererSidebar />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-card border-b border-border px-4 py-4 lg:px-6">
          <CalendarHeader
            weekStart={weekStart}
            onPrevWeek={handlePrevWeek}
            onNextWeek={handleNextWeek}
            viewMode={viewMode}
            onViewChange={setViewMode}
          />
        </header>

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-6 pb-20 lg:pb-6">
          <div className="flex gap-6">
            {/* Calendar grid */}
            <div className={selectedDate ? "flex-1" : "w-full"}>
              <CalendarGrid
                weekDays={weekDays}
                selectedDate={selectedDate ?? undefined}
                selectedMealType={selectedMealType ?? undefined}
                onCellClick={handleCellClick}
              />
            </div>

            {/* Detail panel (desktop) */}
            {selectedDate && selectedMealType && (
              <div className="hidden lg:block w-80 shrink-0">
                <MealDetailPanel
                  date={selectedDate}
                  mealType={selectedMealType}
                  meal={selectedMeal}
                  onClose={handleClosePanel}
                  onCopy={() => console.log("Copy meal")}
                />
              </div>
            )}
          </div>
        </main>

        <CatererMobileNav />
      </div>

      {/* Mobile detail panel overlay */}
      {selectedDate && selectedMealType && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50">
          <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-2xl max-h-[80vh] overflow-auto p-4">
            <MealDetailPanel
              date={selectedDate}
              mealType={selectedMealType}
              meal={selectedMeal}
              onClose={handleClosePanel}
              onCopy={() => console.log("Copy meal")}
            />
          </div>
        </div>
      )}
    </div>
  );
}
