"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { WeekHeader } from "@/components/menu/week-header";
import { MealToggle } from "@/components/menu/meal-toggle";
import { WeekStrip } from "@/components/menu/week-strip";
import { MealDetailCard } from "@/components/menu/meal-detail-card";
import { CommentsPreview } from "@/components/menu/comments-preview";
import { EmptyState } from "@/components/menu/empty-state";
import { BottomTabs } from "@/components/home/bottom-tabs";

const SWIPE_THRESHOLD = 50; // px
const SWIPE_VELOCITY_THRESHOLD = 300; // px/s

const slideVariants = {
  enter: (dir: 1 | -1) => ({ x: dir * 60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: 1 | -1) => ({ x: dir * -60, opacity: 0 }),
};

// Mock data for meals
const mockMeals: Record<
  string,
  {
    lunch?: {
      image: string;
      items: { name: string; icon: string }[];
      allergens: string[];
      likes: number;
    };
    dinner?: {
      image: string;
      items: { name: string; icon: string }[];
      allergens: string[];
      likes: number;
    };
  }
> = {
  "2026-06-02": {
    lunch: {
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
      items: [
        { name: "비빔밥", icon: "🍚" },
        { name: "미역국", icon: "🍲" },
        { name: "시금치나물", icon: "🥬" },
        { name: "깍두기", icon: "🥒" },
        { name: "요거트", icon: "🥛" },
      ],
      allergens: ["계란", "우유", "대두"],
      likes: 24,
    },
    dinner: {
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=600&fit=crop",
      items: [
        { name: "된장찌개", icon: "🍲" },
        { name: "고등어구이", icon: "🐟" },
        { name: "콩나물무침", icon: "🌱" },
        { name: "배추김치", icon: "🥬" },
      ],
      allergens: ["대두", "밀"],
      likes: 18,
    },
  },
  "2026-06-03": {
    lunch: {
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=600&fit=crop",
      items: [
        { name: "김치볶음밥", icon: "🍳" },
        { name: "계란국", icon: "🥚" },
        { name: "단무지", icon: "🥒" },
        { name: "깻잎절임", icon: "🌿" },
        { name: "사과", icon: "🍎" },
      ],
      allergens: ["계란", "밀"],
      likes: 32,
    },
  },
  "2026-06-04": {
    lunch: {
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&h=600&fit=crop",
      items: [
        { name: "제육볶음", icon: "🥩" },
        { name: "잡곡밥", icon: "🍚" },
        { name: "된장국", icon: "🍲" },
        { name: "무생채", icon: "🥬" },
        { name: "배추김치", icon: "🥬" },
      ],
      allergens: ["대두", "밀", "땅콩"],
      likes: 45,
    },
    dinner: {
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop",
      items: [
        { name: "불고기", icon: "🥩" },
        { name: "잡채", icon: "🍜" },
        { name: "두부조림", icon: "🧈" },
        { name: "깍두기", icon: "🥒" },
      ],
      allergens: ["대두", "밀", "참깨"],
      likes: 38,
    },
  },
  "2026-06-05": {
    lunch: {
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&h=600&fit=crop",
      items: [
        { name: "닭볶음탕", icon: "🍗" },
        { name: "흰쌀밥", icon: "🍚" },
        { name: "시금치나물", icon: "🥬" },
        { name: "콩자반", icon: "🫘" },
        { name: "배추김치", icon: "🥬" },
        { name: "수박", icon: "🍉" },
      ],
      allergens: ["대두", "밀"],
      likes: 52,
    },
    dinner: {
      image: "https://images.unsplash.com/photo-1551326844-4df70f78d0e9?w=800&h=600&fit=crop",
      items: [
        { name: "돈까스", icon: "🥩" },
        { name: "샐러드", icon: "🥗" },
        { name: "미소된장국", icon: "🍲" },
        { name: "단무지", icon: "🥒" },
      ],
      allergens: ["밀", "계란", "돼지고기"],
      likes: 41,
    },
  },
  "2026-06-06": {
    lunch: {
      image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&h=600&fit=crop",
      items: [
        { name: "순두부찌개", icon: "🍲" },
        { name: "잡곡밥", icon: "🍚" },
        { name: "멸치볶음", icon: "🐟" },
        { name: "오이소박이", icon: "🥒" },
        { name: "귤", icon: "🍊" },
      ],
      allergens: ["대두", "계란"],
      likes: 29,
    },
  },
};

const mockComments = [
  { id: "1", author: "김민수", content: "오늘 닭볶음탕 진짜 맛있었어요!" },
  { id: "2", author: "이지현", content: "시금치 나물이 살짝 짜네요" },
  { id: "3", author: "박준호", content: "수박 최고 ^^" },
];

function getWeekDays(baseDate: Date) {
  const days = [];
  const dayNames = ["월", "화", "수", "목", "금"];
  
  // Find Monday of the week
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
  const firstDay = new Date(days[0].dateString);
  const lastDay = new Date(days[4].dateString);
  
  const month = firstDay.getMonth() + 1;
  return `${month}월 ${firstDay.getDate()}일 - ${lastDay.getDate()}일`;
}

function formatDateTitle(dateString: string) {
  const date = new Date(dateString);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];
  const dayOfWeek = dayNames[date.getDay()];
  
  return `${month}월 ${day}일 ${dayOfWeek}요일`;
}

export default function MenuPage() {
  const router = useRouter();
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

  // Default to today if it's in the current week, otherwise first day
  const todayString = new Date().toISOString().split("T")[0];
  const initialSelectedDate = weekDays.find((d) => d.dateString === todayString)?.dateString || weekDays[0].dateString;
  const [selectedDate, setSelectedDate] = useState(initialSelectedDate);

  // Update selected date when week changes
  const handleWeekChange = (offset: number) => {
    setDirection(offset > weekOffset ? 1 : -1);
    setWeekOffset(offset);
    const newBaseDate = new Date();
    newBaseDate.setDate(newBaseDate.getDate() + offset * 7);
    const newWeekDays = getWeekDays(newBaseDate);
    setSelectedDate(newWeekDays[0].dateString);
  };

  // Move to adjacent day; rolls over week boundary
  const goToDay = (delta: 1 | -1) => {
    const currentIdx = weekDays.findIndex((d) => d.dateString === selectedDate);
    setDirection(delta);
    const nextIdx = currentIdx + delta;

    if (nextIdx >= 0 && nextIdx < weekDays.length) {
      setSelectedDate(weekDays[nextIdx].dateString);
      return;
    }

    // Cross week boundary
    const newOffset = weekOffset + delta;
    setWeekOffset(newOffset);
    const newBaseDate = new Date();
    newBaseDate.setDate(newBaseDate.getDate() + newOffset * 7);
    const newWeekDays = getWeekDays(newBaseDate);
    setSelectedDate(
      delta === 1 ? newWeekDays[0].dateString : newWeekDays[newWeekDays.length - 1].dateString
    );
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const offsetX = info.offset.x;
    const velocityX = info.velocity.x;
    if (offsetX < -SWIPE_THRESHOLD || velocityX < -SWIPE_VELOCITY_THRESHOLD) {
      goToDay(1);
    } else if (offsetX > SWIPE_THRESHOLD || velocityX > SWIPE_VELOCITY_THRESHOLD) {
      goToDay(-1);
    }
  };

  const handleSelectDate = (dateString: string) => {
    const currentIdx = weekDays.findIndex((d) => d.dateString === selectedDate);
    const nextIdx = weekDays.findIndex((d) => d.dateString === dateString);
    setDirection(nextIdx >= currentIdx ? 1 : -1);
    setSelectedDate(dateString);
  };

  const mealData = mockMeals[selectedDate]?.[mealType];
  const dateTitle = formatDateTitle(selectedDate);

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20">
      <WeekHeader
        weekLabel={weekLabel}
        onPrevWeek={() => handleWeekChange(weekOffset - 1)}
        onNextWeek={() => handleWeekChange(weekOffset + 1)}
        onBack={() => router.push("/")}
      />
      
      <MealToggle selected={mealType} onSelect={setMealType} />
      
      <WeekStrip
        days={weekDays}
        selectedDate={selectedDate}
        onSelectDate={handleSelectDate}
      />

      <div className="flex-1 py-4 overflow-x-hidden">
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
              <>
                <MealDetailCard
                  dateTitle={dateTitle}
                  mealType={mealType}
                  image={mealData.image}
                  menuItems={mealData.items}
                  allergens={mealData.allergens}
                  onRate={() => {}}
                />
                <CommentsPreview
                  commentCount={3}
                  comments={mockComments}
                  onViewAll={() => {}}
                />
              </>
            ) : (
              <EmptyState />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <BottomTabs />
    </div>
  );
}
