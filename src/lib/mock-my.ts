// ── 내 투표 내역 ──────────────────────
export type MyVoteStatus = "participated" | "missed" | "active-unvoted" | "active-voted";

export interface MyVoteItem {
  id: string;
  title: string;
  status: MyVoteStatus;
  endAt: string;
  myChoice?: string;
  winnerLabel?: string;
  totalVoters: number;
  myChoicePct?: number; // %
}

export const mockMyVotes: MyVoteItem[] = [
  {
    id: "v1",
    title: "다음 주 화요일 중식, 어떤 게 좋아요?",
    status: "active-voted",
    endAt: "2026-06-09T18:00:00",
    myChoice: "돈까스 정식",
    totalVoters: 120,
    myChoicePct: 35,
  },
  {
    id: "v2",
    title: "특식 메뉴 선호도 조사 (6월)",
    status: "active-unvoted",
    endAt: "2026-06-10T12:00:00",
    totalVoters: 205,
  },
  {
    id: "v3",
    title: "여름 보양식, 무엇이 좋을까요?",
    status: "participated",
    endAt: "2026-06-01T18:00:00",
    myChoice: "삼계탕",
    winnerLabel: "삼계탕",
    totalVoters: 174,
    myChoicePct: 53,
  },
  {
    id: "v4",
    title: "5월 새 메뉴 만족도",
    status: "participated",
    endAt: "2026-05-15T18:00:00",
    myChoice: "만족",
    winnerLabel: "매우 만족",
    totalVoters: 76,
    myChoicePct: 37,
  },
  {
    id: "v5",
    title: "4월 신메뉴 후보 선호도",
    status: "missed",
    endAt: "2026-04-20T18:00:00",
    winnerLabel: "치킨 샐러드 볼",
    totalVoters: 142,
  },
];

// ── 내 만족도 평가 내역 ────────────────
export interface MyRatingItem {
  id: string;
  date: string;
  mealType: "lunch" | "dinner";
  mealName: string;
  mealImage: string;
  rating: number;
  comment?: string;
  canEdit: boolean; // 당일 한정
}

export const mockMyRatings: MyRatingItem[] = [
  {
    id: "r1",
    date: "2026-06-08",
    mealType: "lunch",
    mealName: "닭볶음탕 정식",
    mealImage:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=400&h=300&fit=crop",
    rating: 5,
    comment: "오늘 닭볶음탕 진짜 맛있었어요!",
    canEdit: true,
  },
  {
    id: "r2",
    date: "2026-06-07",
    mealType: "lunch",
    mealName: "비빔밥 & 미역국",
    mealImage:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    rating: 4,
    canEdit: false,
  },
  {
    id: "r3",
    date: "2026-06-05",
    mealType: "dinner",
    mealName: "돈까스 정식",
    mealImage:
      "https://images.unsplash.com/photo-1551326844-4df70f78d0e9?w=400&h=300&fit=crop",
    rating: 5,
    comment: "소스 바뀐 거 너무 맛있어요",
    canEdit: false,
  },
  {
    id: "r4",
    date: "2026-06-04",
    mealType: "lunch",
    mealName: "제육볶음",
    mealImage:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop",
    rating: 4,
    canEdit: false,
  },
  {
    id: "r5",
    date: "2026-06-03",
    mealType: "lunch",
    mealName: "김치볶음밥",
    mealImage:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop",
    rating: 3,
    comment: "조금 맵네요",
    canEdit: false,
  },
  {
    id: "r6",
    date: "2026-06-02",
    mealType: "dinner",
    mealName: "된장찌개",
    mealImage:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
    rating: 4,
    canEdit: false,
  },
];

export const MY_VOTE_STATUS_LABEL: Record<MyVoteStatus, string> = {
  "active-voted": "참여 완료",
  "active-unvoted": "투표 가능",
  participated: "참여",
  missed: "미참여",
};

export const MY_VOTE_STATUS_STYLE: Record<MyVoteStatus, string> = {
  "active-voted": "bg-primary/10 text-primary",
  "active-unvoted": "bg-amber-100 text-amber-700",
  participated: "bg-emerald-100 text-emerald-700",
  missed: "bg-zinc-100 text-zinc-500",
};

export function formatVoteDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatMealDate(iso: string): string {
  const date = new Date(iso);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];
  const dow = dayNames[date.getDay()];
  return `${month}월 ${day}일 ${dow}요일`;
}
