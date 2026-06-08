"use client";

import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface MenuItem {
  name: string;
  icon?: string;
}

interface MealDetailCardProps {
  dateTitle: string;
  mealType: "lunch" | "dinner";
  image: string;
  menuItems: MenuItem[];
  allergens: string[];
  onRate?: () => void;
}

export function MealDetailCard({
  dateTitle,
  mealType,
  image,
  menuItems,
  allergens,
  onRate,
}: MealDetailCardProps) {
  const mealTypeLabel = mealType === "lunch" ? "중식" : "석식";

  return (
    <Card className="mx-4 rounded-2xl border border-border shadow-sm overflow-hidden">
      <div className="aspect-[4/3] relative">
        <Image
          src={image}
          alt={`${dateTitle} ${mealTypeLabel}`}
          fill
          sizes="(max-width: 480px) 100vw, 480px"
          className="object-cover"
        />
      </div>
      <CardContent className="p-4">
        <h2 className="text-lg font-semibold text-foreground mb-3">
          {dateTitle} · {mealTypeLabel}
        </h2>

        <ul className="space-y-2 mb-4">
          {menuItems.map((item, index) => (
            <li key={index} className="flex items-center gap-2 text-foreground">
              <span className="text-base">{item.icon || "•"}</span>
              <span className="text-sm">{item.name}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-5">
          {allergens.map((allergen) => (
            <Badge
              key={allergen}
              variant="secondary"
              className="rounded-full text-xs font-normal bg-amber-100 text-amber-800 hover:bg-amber-100"
            >
              {allergen}
            </Badge>
          ))}
        </div>

        <Button
          render={<Link href="/rate" />}
          nativeButton={false}
          size="lg"
          className="w-full h-12 rounded-full text-base font-semibold"
          variant="default"
        >
          <Star className="h-5 w-5 mr-2" />
          만족도 평가
        </Button>
      </CardContent>
    </Card>
  );
}
