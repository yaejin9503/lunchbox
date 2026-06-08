// ── 대시보드용 ────────────────────────
export interface DashboardKpi {
  satisfactionAvg: number;
  satisfactionDelta: number;
  wasteRate: number;
  wasteDelta: number;
  voteParticipation: number;
  activeEmployees: number;
  totalEmployees: number;
}

export const dashboardKpi: DashboardKpi = {
  satisfactionAvg: 4.3,
  satisfactionDelta: 0.2,
  wasteRate: 12.4,
  wasteDelta: -2.1,
  voteParticipation: 68,
  activeEmployees: 124,
  totalEmployees: 142,
};

// ── 우리 회사 대상 활성 투표 ───────────
export interface DashboardActiveVote {
  id: string;
  title: string;
  endAt: string;
  myParticipationPct: number;
  totalParticipationPct: number;
}

export const dashboardActiveVotes: DashboardActiveVote[] = [
  {
    id: "v1",
    title: "다음 주 화요일 중식, 어떤 게 좋아요?",
    endAt: "2026-06-09T18:00:00",
    myParticipationPct: 72,
    totalParticipationPct: 58,
  },
  {
    id: "v2",
    title: "특식 메뉴 선호도 조사 (6월)",
    endAt: "2026-06-10T12:00:00",
    myParticipationPct: 45,
    totalParticipationPct: 38,
  },
];

// ── 이번 주 식단 미리보기 ──────────────
export interface DashboardMealPreview {
  date: string;
  dayLabel: string;
  lunch?: string;
  dinner?: string;
  isToday: boolean;
}

export const dashboardWeekMeals: DashboardMealPreview[] = [
  {
    date: "2026-06-08",
    dayLabel: "월",
    lunch: "닭볶음탕 정식",
    dinner: "돈까스",
    isToday: true,
  },
  {
    date: "2026-06-09",
    dayLabel: "화",
    lunch: "비빔밥",
    dinner: "불고기 정식",
    isToday: false,
  },
  {
    date: "2026-06-10",
    dayLabel: "수",
    lunch: "제육볶음",
    dinner: "순두부찌개",
    isToday: false,
  },
  {
    date: "2026-06-11",
    dayLabel: "목",
    lunch: "김치볶음밥",
    isToday: false,
  },
  {
    date: "2026-06-12",
    dayLabel: "금",
    lunch: "삼계탕",
    dinner: "스테이크 정식",
    isToday: false,
  },
];

// ── 식단 캘린더 (read-only) ───────────
export interface CompanyMeal {
  image: string;
  items: { name: string; icon: string }[];
  allergens: string[];
}

export const companyMockMeals: Record<
  string,
  { lunch?: CompanyMeal; dinner?: CompanyMeal }
> = {
  "2026-06-08": {
    lunch: {
      image:
        "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&h=600&fit=crop",
      items: [
        { name: "닭볶음탕", icon: "🍗" },
        { name: "흰쌀밥", icon: "🍚" },
        { name: "시금치나물", icon: "🥬" },
        { name: "콩자반", icon: "🫘" },
        { name: "배추김치", icon: "🥬" },
        { name: "수박", icon: "🍉" },
      ],
      allergens: ["대두", "밀"],
    },
    dinner: {
      image:
        "https://images.unsplash.com/photo-1551326844-4df70f78d0e9?w=800&h=600&fit=crop",
      items: [
        { name: "돈까스", icon: "🥩" },
        { name: "샐러드", icon: "🥗" },
        { name: "미소된장국", icon: "🍲" },
        { name: "단무지", icon: "🥒" },
      ],
      allergens: ["밀", "계란", "돼지고기"],
    },
  },
  "2026-06-09": {
    lunch: {
      image:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
      items: [
        { name: "비빔밥", icon: "🍚" },
        { name: "미역국", icon: "🍲" },
        { name: "시금치나물", icon: "🥬" },
        { name: "깍두기", icon: "🥒" },
      ],
      allergens: ["계란", "대두"],
    },
    dinner: {
      image:
        "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop",
      items: [
        { name: "불고기", icon: "🥩" },
        { name: "잡채", icon: "🍜" },
        { name: "두부조림", icon: "🧈" },
        { name: "깍두기", icon: "🥒" },
      ],
      allergens: ["대두", "밀", "참깨"],
    },
  },
  "2026-06-10": {
    lunch: {
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&h=600&fit=crop",
      items: [
        { name: "제육볶음", icon: "🥩" },
        { name: "잡곡밥", icon: "🍚" },
        { name: "된장국", icon: "🍲" },
        { name: "무생채", icon: "🥬" },
      ],
      allergens: ["대두", "밀"],
    },
  },
  "2026-06-11": {
    lunch: {
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=600&fit=crop",
      items: [
        { name: "김치볶음밥", icon: "🍳" },
        { name: "계란국", icon: "🥚" },
        { name: "사과", icon: "🍎" },
      ],
      allergens: ["계란", "밀"],
    },
  },
  "2026-06-12": {
    lunch: {
      image:
        "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&h=600&fit=crop",
      items: [
        { name: "삼계탕", icon: "🍲" },
        { name: "잡곡밥", icon: "🍚" },
        { name: "오이소박이", icon: "🥒" },
      ],
      allergens: ["땅콩", "대두"],
    },
  },
};

// ── 급식업체 정보 ──────────────────────
export interface CatererInfo {
  name: string;
  logo: string;
  description: string;
  contractStart: string;
  contractEnd: string;
  manager: {
    name: string;
    role: string;
    email: string;
    phone: string;
  };
  ourPerformance: {
    satisfactionAvg: number;
    industrySatisfactionAvg: number;
    wasteRate: number;
    industryWasteRate: number;
    mealsProvided: number;
  };
  support: {
    weekday: string;
    weekend: string;
    holiday: string;
    response: string;
  };
}

export const mockCatererInfo: CatererInfo = {
  name: "한솥푸드",
  logo: "🍱",
  description:
    "신선한 식재료와 정성으로 매일 건강한 한끼를 제공합니다. 12년 노하우로 전국 200여 기업과 함께하고 있어요.",
  contractStart: "2026-01-01",
  contractEnd: "2026-12-31",
  manager: {
    name: "박지영",
    role: "운영 담당자",
    email: "jiyoung.park@hansolfood.com",
    phone: "02-1234-5678",
  },
  ourPerformance: {
    satisfactionAvg: 4.5,
    industrySatisfactionAvg: 4.2,
    wasteRate: 9.8,
    industryWasteRate: 12.4,
    mealsProvided: 2,
  },
  support: {
    weekday: "07:00 ~ 20:00",
    weekend: "10:00 ~ 16:00",
    holiday: "휴무",
    response: "평균 응답 시간 12분",
  },
};

export function formatDayLeft(endIso: string): string {
  const diffMs = new Date(endIso).getTime() - Date.now();
  const days = Math.ceil(diffMs / 86_400_000);
  if (days < 0) return "만료됨";
  if (days === 0) return "오늘 마감";
  return `D-${days}`;
}

export function formatRemainingHours(endIso: string): string {
  const diffMs = new Date(endIso).getTime() - Date.now();
  if (diffMs <= 0) return "마감";
  const min = Math.floor(diffMs / 60_000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (day >= 1) return `${day}일 남음`;
  if (hr >= 1) return `${hr}시간 남음`;
  return `${min}분 남음`;
}
