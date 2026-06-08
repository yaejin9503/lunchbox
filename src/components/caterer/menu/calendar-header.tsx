"use client";

import { ChevronLeft, ChevronRight, FileDown, Vote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CalendarHeaderProps {
  businessName?: string;
  weekStart: Date;
  onPrevWeek: () => void;
  onNextWeek: () => void;
  viewMode: "week" | "month" | "list";
  onViewChange: (view: "week" | "month" | "list") => void;
}

export function CalendarHeader({
  businessName = "한솥푸드",
  weekStart,
  onPrevWeek,
  onNextWeek,
  viewMode,
  onViewChange,
}: CalendarHeaderProps) {
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);

  const formatDate = (date: Date) =>
    `${date.getMonth() + 1}월 ${date.getDate()}일`;

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      {/* Left: Business name + Week navigation */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-foreground">{businessName}</span>
          <Badge variant="secondary" className="text-xs font-medium bg-primary/10 text-primary border-0">
            급식업체
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={onPrevWeek}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium min-w-[140px] text-center">
            {formatDate(weekStart)} - {formatDate(weekEnd)}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={onNextWeek}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Center: View toggle */}
      <Tabs value={viewMode} onValueChange={(v) => onViewChange(v as "week" | "month" | "list")}>
        <TabsList className="h-9">
          <TabsTrigger value="week" className="text-sm">주간</TabsTrigger>
          <TabsTrigger value="month" className="text-sm">월간</TabsTrigger>
          <TabsTrigger value="list" className="text-sm">리스트</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
          <FileDown className="h-4 w-4" />
          PDF 다운로드
        </Button>
        <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
          <Vote className="h-4 w-4" />
          투표 생성하기
        </Button>
      </div>
    </div>
  );
}
