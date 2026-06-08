"use client";

interface DayInfo {
  dayOfWeek: string;
  date: number;
  isToday: boolean;
  dateString: string;
}

interface WeekStripProps {
  days: DayInfo[];
  selectedDate: string;
  onSelectDate: (dateString: string) => void;
}

export function WeekStrip({ days, selectedDate, onSelectDate }: WeekStripProps) {
  return (
    <div className="flex items-center justify-between px-4 py-2 border-b border-border">
      {days.map((day) => {
        const isSelected = selectedDate === day.dateString;
        return (
          <button
            key={day.dateString}
            onClick={() => onSelectDate(day.dateString)}
            className={`flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-colors ${
              isSelected
                ? "bg-primary/10"
                : "hover:bg-muted"
            }`}
          >
            <span
              className={`text-xs font-medium ${
                isSelected ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {day.dayOfWeek}
            </span>
            <span
              className={`text-lg font-semibold ${
                isSelected ? "text-primary" : "text-foreground"
              }`}
            >
              {day.date}
            </span>
            {day.isToday && (
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            )}
            {!day.isToday && <span className="h-1.5 w-1.5" />}
          </button>
        );
      })}
    </div>
  );
}
