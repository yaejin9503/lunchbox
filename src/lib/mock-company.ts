import type { Period } from "@/components/company/period-filter";

// ── 만족도 ────────────────────────────
export interface SatisfactionTrendPoint {
  label: string;
  score: number;
  responses: number;
}

export interface SatisfactionByMeal {
  meal: string;
  date: string;
  avg: number;
  count: number;
}

export interface Comment {
  id: string;
  body: string;
  rating: number;
  meal: string;
  date: string;
}

export const satisfactionTrend: Record<Period, SatisfactionTrendPoint[]> = {
  week: [
    { label: "월", score: 4.1, responses: 28 },
    { label: "화", score: 4.4, responses: 32 },
    { label: "수", score: 3.8, responses: 24 },
    { label: "목", score: 4.5, responses: 36 },
    { label: "금", score: 4.3, responses: 30 },
  ],
  month: [
    { label: "1주차", score: 4.0, responses: 132 },
    { label: "2주차", score: 4.2, responses: 145 },
    { label: "3주차", score: 4.3, responses: 152 },
    { label: "4주차", score: 4.5, responses: 138 },
  ],
  quarter: [
    { label: "4월", score: 4.1, responses: 520 },
    { label: "5월", score: 4.2, responses: 564 },
    { label: "6월", score: 4.3, responses: 312 },
  ],
};

export const satisfactionByMeal: SatisfactionByMeal[] = [
  { meal: "닭볶음탕 정식", date: "6/8 중식", avg: 4.6, count: 28 },
  { meal: "비빔밥 & 미역국", date: "6/7 중식", avg: 4.3, count: 32 },
  { meal: "돈까스 정식", date: "6/5 석식", avg: 4.5, count: 24 },
  { meal: "제육볶음", date: "6/4 중식", avg: 4.2, count: 26 },
  { meal: "불고기 & 잡채", date: "6/4 석식", avg: 4.4, count: 22 },
  { meal: "순두부찌개", date: "6/6 중식", avg: 3.8, count: 18 },
];

export const ratingDistribution = [
  { rating: "1점", count: 4, color: "#ef4444" },
  { rating: "2점", count: 8, color: "#f97316" },
  { rating: "3점", count: 24, color: "#eab308" },
  { rating: "4점", count: 62, color: "#84cc16" },
  { rating: "5점", count: 52, color: "#22c55e" },
];

export const comments: Comment[] = [
  {
    id: "cm1",
    body: "오늘 닭볶음탕 진짜 맛있었어요!",
    rating: 5,
    meal: "닭볶음탕 정식",
    date: "6월 8일",
  },
  {
    id: "cm2",
    body: "시금치나물이 살짝 짜네요",
    rating: 3,
    meal: "비빔밥 & 미역국",
    date: "6월 7일",
  },
  {
    id: "cm3",
    body: "돈까스 소스 새로 바뀐 거 너무 맛있어요",
    rating: 5,
    meal: "돈까스 정식",
    date: "6월 5일",
  },
  {
    id: "cm4",
    body: "제육볶음 양념이 딱 좋았습니다",
    rating: 4,
    meal: "제육볶음",
    date: "6월 4일",
  },
  {
    id: "cm5",
    body: "양이 조금 적어요",
    rating: 3,
    meal: "순두부찌개",
    date: "6월 6일",
  },
];

// ── 잔반 ────────────────────────────
export interface WasteTrendPoint {
  label: string;
  ours: number; // %
  industry: number; // %
}

export const wasteTrend: Record<Period, WasteTrendPoint[]> = {
  week: [
    { label: "월", ours: 14.2, industry: 15.1 },
    { label: "화", ours: 11.5, industry: 14.8 },
    { label: "수", ours: 13.8, industry: 15.3 },
    { label: "목", ours: 9.2, industry: 14.6 },
    { label: "금", ours: 12.4, industry: 14.9 },
  ],
  month: [
    { label: "1주차", ours: 14.6, industry: 15.2 },
    { label: "2주차", ours: 13.1, industry: 15.0 },
    { label: "3주차", ours: 11.8, industry: 14.7 },
    { label: "4주차", ours: 12.4, industry: 14.9 },
  ],
  quarter: [
    { label: "4월", ours: 15.3, industry: 15.5 },
    { label: "5월", ours: 13.6, industry: 15.1 },
    { label: "6월", ours: 12.4, industry: 14.9 },
  ],
};

export const wasteByMeal = [
  { meal: "닭볶음탕", waste: 8.2, provided: 50 },
  { meal: "비빔밥", waste: 11.5, provided: 50 },
  { meal: "돈까스", waste: 6.4, provided: 50 },
  { meal: "제육볶음", waste: 10.2, provided: 50 },
  { meal: "순두부찌개", waste: 18.6, provided: 50 },
  { meal: "불고기", waste: 9.0, provided: 50 },
];
