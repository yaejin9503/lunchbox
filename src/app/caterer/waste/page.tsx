"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { CatererMobileNav } from "@/components/caterer/caterer-sidebar";
import { WasteHeader } from "@/components/caterer/waste/waste-header";
import { WasteFilters } from "@/components/caterer/waste/waste-filters";
import { MealContextCard } from "@/components/caterer/waste/meal-context-card";
import { WasteInputForm } from "@/components/caterer/waste/waste-input-form";
import { WasteWarningDialog } from "@/components/caterer/waste/waste-warning-dialog";
import { Button } from "@/components/ui/button";

// Mock data
const mockCompanies = [
  { id: "1", name: "삼성전자" },
  { id: "2", name: "네이버" },
  { id: "3", name: "카카오" },
];

const mockMeals: Record<string, { lunch?: MealData; dinner?: MealData }> = {
  "lunch-1": {
    lunch: {
      name: "제육볶음 정식",
      imageUrl: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=200&h=200&fit=crop",
      menuItems: ["제육볶음", "된장찌개", "계란찜", "배추김치", "쌀밥"],
      providedAmount: 50,
    },
  },
  "lunch-2": {
    lunch: {
      name: "비빔밥 정식",
      imageUrl: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=200&h=200&fit=crop",
      menuItems: ["비빔밥", "미역국", "오이무침", "김치"],
      providedAmount: 45,
    },
  },
  "dinner-1": {
    dinner: {
      name: "돈까스 정식",
      imageUrl: "https://images.unsplash.com/photo-1604908177453-7462950a6a3b?w=200&h=200&fit=crop",
      menuItems: ["돈까스", "우동", "샐러드", "단무지"],
      providedAmount: 35,
    },
  },
};

interface MealData {
  name: string;
  imageUrl?: string;
  menuItems: string[];
  providedAmount: number;
}

export default function CatererWastePage() {
  const router = useRouter();
  const [date, setDate] = useState(new Date());
  const [mealType, setMealType] = useState<"lunch" | "dinner">("lunch");
  const [company, setCompany] = useState("1");
  const [wasteAmount, setWasteAmount] = useState("");
  const [memo, setMemo] = useState("");
  const [showWarning, setShowWarning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get meal data based on filters
  const currentMeal = useMemo(() => {
    const key = `${mealType}-${company}`;
    const mealData = mockMeals[key];
    return mealData?.[mealType];
  }, [mealType, company]);

  const providedAmount = currentMeal?.providedAmount || 0;
  const wasteNum = parseFloat(wasteAmount) || 0;

  const handleSubmit = () => {
    if (!currentMeal) return;

    // Check if waste > provided
    if (wasteNum > providedAmount) {
      setShowWarning(true);
      return;
    }

    saveWaste();
  };

  const saveWaste = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    // Navigate back or show success
    router.push("/caterer");
  };

  const canSubmit = currentMeal && wasteAmount && parseFloat(wasteAmount) >= 0;

  return (
    <div className="min-h-screen bg-background max-w-[480px] mx-auto relative flex flex-col">
      <WasteHeader />

      <main className="flex-1 p-4 space-y-4 pb-28">
        {/* Filters */}
        <WasteFilters
          date={date}
          onDateChange={setDate}
          mealType={mealType}
          onMealTypeChange={setMealType}
          company={company}
          onCompanyChange={setCompany}
          companies={mockCompanies}
        />

        {/* Meal context */}
        <MealContextCard meal={currentMeal} />

        {/* Waste input form - only show if meal exists */}
        {currentMeal && (
          <WasteInputForm
            wasteAmount={wasteAmount}
            onWasteAmountChange={setWasteAmount}
            providedAmount={providedAmount}
            memo={memo}
            onMemoChange={setMemo}
          />
        )}

        {/* CTA if no meal */}
        {!currentMeal && (
          <Button
            className="w-full bg-primary hover:bg-primary/90"
            onClick={() => router.push("/caterer/menu")}
          >
            식단 등록하러 가기
          </Button>
        )}
      </main>

      {/* Sticky submit button */}
      {currentMeal && (
        <div className="fixed bottom-16 lg:bottom-0 left-0 right-0 p-4 bg-background border-t border-border max-w-[480px] mx-auto">
          <Button
            className="w-full h-12 text-base bg-primary hover:bg-primary/90 disabled:opacity-50"
            disabled={!canSubmit || isSubmitting}
            onClick={handleSubmit}
          >
            {isSubmitting ? "저장 중..." : "저장"}
          </Button>
        </div>
      )}

      <CatererMobileNav />

      {/* Warning dialog */}
      <WasteWarningDialog
        open={showWarning}
        onOpenChange={setShowWarning}
        wasteAmount={wasteNum}
        providedAmount={providedAmount}
        onConfirm={() => {
          setShowWarning(false);
          saveWaste();
        }}
      />
    </div>
  );
}
