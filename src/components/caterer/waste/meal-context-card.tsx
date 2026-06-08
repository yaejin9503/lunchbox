"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface MealContextCardProps {
  meal?: {
    name: string;
    imageUrl?: string;
    menuItems: string[];
    providedAmount: number; // kg
  };
}

export function MealContextCard({ meal }: MealContextCardProps) {
  if (!meal) {
    return (
      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="p-4 text-center">
          <span className="text-3xl mb-2 block">🥗</span>
          <p className="text-sm font-medium text-amber-800">
            식단이 등록되지 않았어요
          </p>
          <p className="text-xs text-amber-600 mt-1">
            먼저 식단을 등록해 주세요
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-3">
          {/* Meal image */}
          <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
            {meal.imageUrl ? (
              <Image
                src={meal.imageUrl}
                alt={meal.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-2xl">
                🍱
              </div>
            )}
          </div>

          {/* Meal info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-foreground text-sm">{meal.name}</p>
                <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                  {meal.menuItems.join(", ")}
                </p>
              </div>
              <Badge variant="secondary" className="shrink-0 text-xs">
                제공량 {meal.providedAmount}kg
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
