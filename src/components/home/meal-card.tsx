"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface MealCardProps {
  lunchMenu?: string[];
  dinnerMenu?: string[];
  mealImage?: string;
}

export function MealCard({
  lunchMenu = ["닭볶음탕", "시금치나물", "배추김치"],
  dinnerMenu = ["된장찌개", "계란말이", "콩나물무침"],
  mealImage = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
}: MealCardProps) {
  const [selectedMeal, setSelectedMeal] = useState<"lunch" | "dinner">("lunch");
  const currentMenu = selectedMeal === "lunch" ? lunchMenu : dinnerMenu;

  return (
    <Card className="rounded-2xl border border-border shadow-sm">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl">
            <Image
              src={mealImage}
              alt="오늘의 식단"
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-foreground">오늘의 식단</h3>
              <div className="flex items-center gap-1 rounded-full bg-muted p-0.5">
                <button
                  onClick={() => setSelectedMeal("lunch")}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                    selectedMeal === "lunch"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  중식
                </button>
                <button
                  onClick={() => setSelectedMeal("dinner")}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                    selectedMeal === "dinner"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  석식
                </button>
              </div>
            </div>
            <ul className="space-y-0.5">
              {currentMenu.map((item, index) => (
                <li key={index} className="text-sm text-muted-foreground">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Link
          href="/menu"
          className="mt-3 flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          자세히 <ChevronRight className="h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
