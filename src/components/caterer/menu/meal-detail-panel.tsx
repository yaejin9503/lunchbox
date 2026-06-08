"use client";

import Image from "next/image";
import { X, Copy, Upload, ImageIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MealDetailPanelProps {
  date: Date;
  mealType: "lunch" | "dinner";
  meal?: {
    id: string;
    name: string;
    imageUrl?: string;
    menuItems: string[];
    targetCompanies: string[];
    hasVote?: boolean;
    hasWaste?: boolean;
  };
  onClose: () => void;
  onCopy?: () => void;
}

const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

export function MealDetailPanel({
  date,
  mealType,
  meal,
  onClose,
  onCopy,
}: MealDetailPanelProps) {
  const formattedDate = `${date.getMonth() + 1}월 ${date.getDate()}일 (${dayNames[date.getDay()]})`;
  const mealLabel = mealType === "lunch" ? "중식" : "석식";

  return (
    <Card className="h-fit sticky top-4">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{formattedDate}</p>
            <CardTitle className="text-lg">{mealLabel}</CardTitle>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 -mr-2 -mt-2"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {meal ? (
          <>
            {/* Photo upload area */}
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-muted border-2 border-dashed border-border">
              {meal.imageUrl ? (
                <>
                  <Image
                    src={meal.imageUrl}
                    alt={meal.name}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="secondary" size="sm" className="gap-2">
                      <Upload className="h-4 w-4" />
                      사진 변경
                    </Button>
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
                  <ImageIcon className="h-8 w-8" />
                  <span className="text-sm">사진 업로드</span>
                </div>
              )}
            </div>

            {/* Meal name */}
            <div>
              <p className="text-sm font-medium text-foreground">{meal.name}</p>
            </div>

            {/* Menu items */}
            <div>
              <p className="text-xs text-muted-foreground mb-2">메뉴 항목</p>
              <ul className="space-y-1">
                {meal.menuItems.map((item, idx) => (
                  <li key={idx} className="text-sm text-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Target companies */}
            <div>
              <p className="text-xs text-muted-foreground mb-2">대상 계약사</p>
              <div className="flex flex-wrap gap-1.5">
                {meal.targetCompanies.map((company, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs">
                    {company}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Status badges */}
            <div className="flex items-center gap-2">
              {meal.hasVote && (
                <Badge className="bg-blue-100 text-blue-700 border-0">
                  🗳️ 투표 진행 중
                </Badge>
              )}
              {meal.hasWaste && (
                <Badge className="bg-green-100 text-green-700 border-0">
                  ♻️ 잔반 입력됨
                </Badge>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-2">
              <Button variant="outline" className="flex-1 gap-2" onClick={onCopy}>
                <Copy className="h-4 w-4" />
                복제
              </Button>
              <Button className="flex-1 bg-primary hover:bg-primary/90">
                수정하기
              </Button>
            </div>
          </>
        ) : (
          <div className="py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
              <ImageIcon className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              등록된 식단이 없습니다
            </p>
            <Button className="bg-primary hover:bg-primary/90">
              식단 등록하기
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
