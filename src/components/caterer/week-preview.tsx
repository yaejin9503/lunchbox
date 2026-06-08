"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X } from "lucide-react";

type DayMealStatus = {
  date: number;
  dayName: string;
  lunch: boolean;
  dinner: boolean;
};

interface WeekPreviewProps {
  weekData?: DayMealStatus[];
}

const defaultWeekData: DayMealStatus[] = [
  { date: 2, dayName: "월", lunch: true, dinner: true },
  { date: 3, dayName: "화", lunch: true, dinner: true },
  { date: 4, dayName: "수", lunch: true, dinner: false },
  { date: 5, dayName: "목", lunch: true, dinner: false },
  { date: 6, dayName: "금", lunch: false, dinner: false },
];

export function WeekPreview({ weekData = defaultWeekData }: WeekPreviewProps) {
  return (
    <Card className="rounded-2xl border border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">이번 주 식단 미리보기</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted-foreground">
                <th className="text-left font-medium py-2 pr-2">날짜</th>
                {weekData.map((day) => (
                  <th key={day.date} className="text-center font-medium py-2 px-2 min-w-12">
                    <span className="block text-foreground">{day.date}</span>
                    <span className="block text-xs">{day.dayName}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-left py-2 pr-2 text-muted-foreground">중식</td>
                {weekData.map((day) => (
                  <td key={`lunch-${day.date}`} className="text-center py-2 px-2">
                    {day.lunch ? (
                      <Check className="h-4 w-4 text-green-600 mx-auto" />
                    ) : (
                      <X className="h-4 w-4 text-destructive mx-auto" />
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="text-left py-2 pr-2 text-muted-foreground">석식</td>
                {weekData.map((day) => (
                  <td key={`dinner-${day.date}`} className="text-center py-2 px-2">
                    {day.dinner ? (
                      <Check className="h-4 w-4 text-green-600 mx-auto" />
                    ) : (
                      <X className="h-4 w-4 text-destructive mx-auto" />
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
