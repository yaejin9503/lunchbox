"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, Star, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { companyMockMeals } from "@/lib/mock-company-dashboard";
import { CompanyShell } from "@/components/company/company-shell";
import { Badge } from "@/components/ui/badge";

const SWIPE_THRESHOLD = 50;
const SWIPE_VELOCITY_THRESHOLD = 300;

const slideVariants = {
  enter: (dir: 1 | -1) => ({ x: dir * 60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: 1 | -1) => ({ x: dir * -60, opacity: 0 }),
};

function getWeekDays(baseDate: Date) {
  const days = [];
  const dayNames = ["월", "화", "수", "목", "금"];
  const monday = new Date(baseDate);
  const dayOfWeek = monday.getDay();
  const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  monday.setDate(monday.getDate() + diff);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < 5; i++) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    const dateString = date.toISOString().split("T")[0];
    days.push({
      dayOfWeek: dayNames[i],
      date: date.getDate(),
      isToday: date.getTime() === today.getTime(),
      dateString,
    });
  }
  return days;
}

function formatWeekLabel(baseDate: Date) {
  const days = getWeekDays(baseDate);
  const first = new Date(days[0].dateString);
  const last = new Date(days[4].dateString);
  return `${first.getMonth() + 1}월 ${first.getDate()}일 - ${last.getDate()}일`;
}

function formatDateTitle(dateString: string) {
  const date = new Date(dateString);
  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${dayNames[date.getDay()]}요일`;
}

// Mock satisfaction lookup per (date, mealType)
function getMealStats(_dateString: string, _mealType: "lunch" | "dinner") {
  return { avg: 4.3 + Math.random() * 0.4, count: 20 + Math.floor(Math.random() * 30) };
}

export default function CompanyMenuPage() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [mealType, setMealType] = useState<"lunch" | "dinner">("lunch");
  const [direction, setDirection] = useState<1 | -1>(1);

  const baseDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + weekOffset * 7);
    return date;
  }, [weekOffset]);

  const weekDays = useMemo(() => getWeekDays(baseDate), [baseDate]);
  const weekLabel = useMemo(() => formatWeekLabel(baseDate), [baseDate]);

  const todayString = new Date().toISOString().split("T")[0];
  const initialSelected =
    weekDays.find((d) => d.dateString === todayString)?.dateString ||
    weekDays[0].dateString;
  const [selectedDate, setSelectedDate] = useState(initialSelected);

  const handleWeekChange = (offset: number) => {
    setDirection(offset > weekOffset ? 1 : -1);
    setWeekOffset(offset);
    const newBase = new Date();
    newBase.setDate(newBase.getDate() + offset * 7);
    setSelectedDate(getWeekDays(newBase)[0].dateString);
  };

  const goToDay = (delta: 1 | -1) => {
    const currentIdx = weekDays.findIndex((d) => d.dateString === selectedDate);
    setDirection(delta);
    const nextIdx = currentIdx + delta;
    if (nextIdx >= 0 && nextIdx < weekDays.length) {
      setSelectedDate(weekDays[nextIdx].dateString);
      return;
    }
    const newOffset = weekOffset + delta;
    setWeekOffset(newOffset);
    const newBase = new Date();
    newBase.setDate(newBase.getDate() + newOffset * 7);
    const newDays = getWeekDays(newBase);
    setSelectedDate(
      delta === 1 ? newDays[0].dateString : newDays[newDays.length - 1].dateString,
    );
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (
      info.offset.x < -SWIPE_THRESHOLD ||
      info.velocity.x < -SWIPE_VELOCITY_THRESHOLD
    )
      goToDay(1);
    else if (
      info.offset.x > SWIPE_THRESHOLD ||
      info.velocity.x > SWIPE_VELOCITY_THRESHOLD
    )
      goToDay(-1);
  };

  const handleSelectDate = (dateString: string) => {
    const currentIdx = weekDays.findIndex((d) => d.dateString === selectedDate);
    const nextIdx = weekDays.findIndex((d) => d.dateString === dateString);
    setDirection(nextIdx >= currentIdx ? 1 : -1);
    setSelectedDate(dateString);
  };

  const mealData = companyMockMeals[selectedDate]?.[mealType];
  const dateTitle = formatDateTitle(selectedDate);
  const mealStats = mealData ? getMealStats(selectedDate, mealType) : null;
  const mealTypeLabel = mealType === "lunch" ? "중식" : "석식";

  return (
    <CompanyShell mainClassName="max-w-2xl">
          <div className="mb-5">
            <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
              우리 회사 식단
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              제공된 식단을 확인하세요
            </p>
          </div>

          {/* Week nav */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => handleWeekChange(weekOffset - 1)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="이전 주"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <p className="text-sm font-semibold text-foreground">
              {weekLabel}
            </p>
            <button
              type="button"
              onClick={() => handleWeekChange(weekOffset + 1)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="다음 주"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Meal type toggle */}
          <div className="flex items-center gap-1 p-1 bg-muted rounded-xl mb-4 w-fit">
            <button
              type="button"
              onClick={() => setMealType("lunch")}
              className={cn(
                "px-4 py-1.5 rounded-lg text-sm font-medium transition-colors",
                mealType === "lunch"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              중식
            </button>
            <button
              type="button"
              onClick={() => setMealType("dinner")}
              className={cn(
                "px-4 py-1.5 rounded-lg text-sm font-medium transition-colors",
                mealType === "dinner"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              석식
            </button>
          </div>

          {/* Week strip */}
          <div className="grid grid-cols-5 gap-2 mb-5">
            {weekDays.map((d) => {
              const isSelected = d.dateString === selectedDate;
              const hasMeal = !!companyMockMeals[d.dateString]?.[mealType];
              return (
                <button
                  key={d.dateString}
                  type="button"
                  onClick={() => handleSelectDate(d.dateString)}
                  className={cn(
                    "flex flex-col items-center py-2 rounded-xl border transition-all",
                    isSelected
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border bg-card text-muted-foreground hover:bg-muted/50",
                  )}
                >
                  <span className="text-xs font-medium">{d.dayOfWeek}</span>
                  <span
                    className={cn(
                      "text-base mt-0.5",
                      isSelected ? "font-semibold" : "font-medium",
                    )}
                  >
                    {d.date}
                  </span>
                  {d.isToday && (
                    <span className="mt-1 h-1 w-1 rounded-full bg-primary" />
                  )}
                  {!hasMeal && (
                    <span className="mt-1 text-[9px] text-muted-foreground">
                      미등록
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Detail */}
          <div className="overflow-x-hidden">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={selectedDate + mealType}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={handleDragEnd}
                transition={{ type: "spring", stiffness: 600, damping: 38, mass: 0.6 }}
                className="touch-pan-y"
              >
                {mealData ? (
                  <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={mealData.image}
                        alt={`${dateTitle} ${mealTypeLabel}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 672px"
                        className="object-cover"
                      />
                      <Badge className="absolute top-3 left-3 bg-blue-600/90 text-white border-0 text-xs">
                        우리 회사 제공
                      </Badge>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <h2 className="text-lg font-semibold text-foreground">
                          {dateTitle} · {mealTypeLabel}
                        </h2>
                        {mealStats && (
                          <div className="text-right flex-shrink-0">
                            <p className="inline-flex items-center gap-0.5 text-sm font-semibold text-amber-600">
                              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                              {mealStats.avg.toFixed(1)}
                            </p>
                            <p className="text-[11px] text-muted-foreground inline-flex items-center gap-0.5">
                              <Users className="h-3 w-3" />
                              {mealStats.count}명 평가
                            </p>
                          </div>
                        )}
                      </div>

                      <ul className="space-y-2 mb-4">
                        {mealData.items.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2 text-foreground"
                          >
                            <span className="text-base">{item.icon}</span>
                            <span className="text-sm">{item.name}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {mealData.allergens.map((a) => (
                          <Badge
                            key={a}
                            variant="secondary"
                            className="rounded-full text-xs font-normal bg-amber-100 text-amber-800 hover:bg-amber-100"
                          >
                            {a}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-border bg-card p-12 text-center">
                    <p className="text-3xl mb-2">🍽️</p>
                    <p className="text-sm text-muted-foreground">
                      이 끼니 식단이 등록되지 않았어요
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
    </CompanyShell>
  );
}
