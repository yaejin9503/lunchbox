"use client";

import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface WasteFiltersProps {
  date: Date;
  onDateChange: (date: Date) => void;
  mealType: "lunch" | "dinner";
  onMealTypeChange: (type: "lunch" | "dinner") => void;
  company: string;
  onCompanyChange: (company: string) => void;
  companies: { id: string; name: string }[];
}

export function WasteFilters({
  date,
  onDateChange,
  mealType,
  onMealTypeChange,
  company,
  onCompanyChange,
  companies,
}: WasteFiltersProps) {
  const formatDate = (d: Date) => {
    const year = d.getFullYear();
    const month = d.getMonth() + 1;
    const day = d.getDate();
    const dayNames = ["일", "월", "화", "수", "목", "금", "토"];
    return `${year}년 ${month}월 ${day}일 (${dayNames[d.getDay()]})`;
  };

  return (
    <div className="space-y-3">
      {/* Date picker */}
      <Popover>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal",
                "h-11 px-3"
              )}
            />
          }
        >
          <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
          <span>{formatDate(date)}</span>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(d) => d && onDateChange(d)}
          />
        </PopoverContent>
      </Popover>

      {/* Meal type toggle + Company select row */}
      <div className="flex gap-2">
        {/* Meal type toggle */}
        <div className="flex rounded-lg border border-border overflow-hidden">
          <button
            className={cn(
              "px-4 py-2 text-sm font-medium transition-colors",
              mealType === "lunch"
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:bg-muted"
            )}
            onClick={() => onMealTypeChange("lunch")}
          >
            중식
          </button>
          <button
            className={cn(
              "px-4 py-2 text-sm font-medium transition-colors border-l border-border",
              mealType === "dinner"
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:bg-muted"
            )}
            onClick={() => onMealTypeChange("dinner")}
          >
            석식
          </button>
        </div>

        {/* Company select */}
        <Select
          value={company}
          onValueChange={(value) => value && onCompanyChange(value)}
        >
          <SelectTrigger className="flex-1 h-10">
            <SelectValue placeholder="계약사 선택" />
          </SelectTrigger>
          <SelectContent>
            {companies.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
