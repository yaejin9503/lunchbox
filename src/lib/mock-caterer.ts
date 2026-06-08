import type { Period } from "@/components/company/period-filter";

// ── 잔반 통계 ──────────────────────────
export interface WasteTrendPoint {
  label: string;
  rate: number; // %
  amount: number; // kg
}

export const catererWasteTrend: Record<Period, WasteTrendPoint[]> = {
  week: [
    { label: "월", rate: 13.2, amount: 156 },
    { label: "화", rate: 11.5, amount: 132 },
    { label: "수", rate: 14.8, amount: 168 },
    { label: "목", rate: 10.2, amount: 122 },
    { label: "금", rate: 12.4, amount: 145 },
  ],
  month: [
    { label: "1주차", rate: 14.6, amount: 720 },
    { label: "2주차", rate: 13.1, amount: 645 },
    { label: "3주차", rate: 11.8, amount: 580 },
    { label: "4주차", rate: 12.4, amount: 612 },
  ],
  quarter: [
    { label: "4월", rate: 15.3, amount: 2580 },
    { label: "5월", rate: 13.6, amount: 2310 },
    { label: "6월", rate: 12.4, amount: 1420 },
  ],
};

export const catererWasteByCompany = [
  { company: "ABC테크", rate: 9.8, amount: 320 },
  { company: "○○회사", rate: 11.5, amount: 412 },
  { company: "△△테크", rate: 14.2, amount: 245 },
  { company: "□□상사", rate: 18.6, amount: 180 },
];

export const catererWasteByMeal = [
  { meal: "닭볶음탕", rate: 8.2 },
  { meal: "비빔밥", rate: 11.5 },
  { meal: "돈까스", rate: 6.4 },
  { meal: "제육볶음", rate: 10.2 },
  { meal: "순두부찌개", rate: 18.6 },
  { meal: "불고기", rate: 9.0 },
  { meal: "김치볶음밥", rate: 13.4 },
];

// ── 만족도 모니터링 ────────────────────
export const catererSatisfactionTrend: Record<Period, { label: string; score: number }[]> = {
  week: [
    { label: "월", score: 4.1 },
    { label: "화", score: 4.4 },
    { label: "수", score: 3.9 },
    { label: "목", score: 4.5 },
    { label: "금", score: 4.3 },
  ],
  month: [
    { label: "1주차", score: 4.0 },
    { label: "2주차", score: 4.2 },
    { label: "3주차", score: 4.3 },
    { label: "4주차", score: 4.5 },
  ],
  quarter: [
    { label: "4월", score: 4.1 },
    { label: "5월", score: 4.2 },
    { label: "6월", score: 4.3 },
  ],
};

export const catererSatisfactionByCompany = [
  { company: "ABC테크", avg: 4.5, responses: 142 },
  { company: "○○회사", avg: 4.2, responses: 218 },
  { company: "△△테크", avg: 4.3, responses: 88 },
  { company: "□□상사", avg: 3.9, responses: 64 },
];

export const catererSatisfactionByMeal = [
  { meal: "닭볶음탕 정식", date: "6/8 중식", avg: 4.6, count: 84 },
  { meal: "돈까스 정식", date: "6/5 석식", avg: 4.5, count: 72 },
  { meal: "비빔밥 & 미역국", date: "6/7 중식", avg: 4.3, count: 96 },
  { meal: "불고기 & 잡채", date: "6/4 석식", avg: 4.4, count: 68 },
  { meal: "제육볶음", date: "6/4 중식", avg: 4.2, count: 78 },
  { meal: "순두부찌개", date: "6/6 중식", avg: 3.6, count: 54 },
];

export const catererCommentsAll = [
  {
    id: "ca1",
    company: "ABC테크",
    body: "오늘 닭볶음탕 진짜 맛있었어요!",
    rating: 5,
    meal: "닭볶음탕 정식",
    date: "6월 8일",
  },
  {
    id: "ca2",
    company: "○○회사",
    body: "시금치나물이 살짝 짜네요",
    rating: 3,
    meal: "비빔밥 & 미역국",
    date: "6월 7일",
  },
  {
    id: "ca3",
    company: "□□상사",
    body: "양이 조금 적어요",
    rating: 3,
    meal: "순두부찌개",
    date: "6월 6일",
  },
  {
    id: "ca4",
    company: "ABC테크",
    body: "돈까스 소스 새로 바뀐 거 너무 맛있어요",
    rating: 5,
    meal: "돈까스 정식",
    date: "6월 5일",
  },
  {
    id: "ca5",
    company: "△△테크",
    body: "제육볶음 양념이 딱 좋았습니다",
    rating: 4,
    meal: "제육볶음",
    date: "6월 4일",
  },
];

// ── 계약사 관리 ────────────────────────
export type ContractStatus = "active" | "expiring-soon" | "expired";

export interface Contract {
  id: string;
  companyName: string;
  manager: string;
  managerEmail: string;
  startDate: string;
  endDate: string;
  employeeCount: number;
  avgRating: number;
  wasteRate: number;
  status: ContractStatus;
  mealCount: number; // 운영 끼니 수
}

export const mockContracts: Contract[] = [
  {
    id: "ct1",
    companyName: "ABC테크",
    manager: "박지영",
    managerEmail: "jiyoung.park@abctech.com",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    employeeCount: 142,
    avgRating: 4.5,
    wasteRate: 9.8,
    status: "active",
    mealCount: 2,
  },
  {
    id: "ct2",
    companyName: "○○회사",
    manager: "이수연",
    managerEmail: "sooyeon.lee@ooco.com",
    startDate: "2026-03-15",
    endDate: "2027-03-14",
    employeeCount: 218,
    avgRating: 4.2,
    wasteRate: 11.5,
    status: "active",
    mealCount: 2,
  },
  {
    id: "ct3",
    companyName: "△△테크",
    manager: "최민호",
    managerEmail: "minho.choi@triangle.com",
    startDate: "2025-08-01",
    endDate: "2026-07-31",
    employeeCount: 88,
    avgRating: 4.3,
    wasteRate: 14.2,
    status: "expiring-soon",
    mealCount: 1,
  },
  {
    id: "ct4",
    companyName: "□□상사",
    manager: "정현우",
    managerEmail: "hyunwoo.jung@squarebox.com",
    startDate: "2025-12-01",
    endDate: "2026-11-30",
    employeeCount: 64,
    avgRating: 3.9,
    wasteRate: 18.6,
    status: "active",
    mealCount: 2,
  },
  {
    id: "ct5",
    companyName: "◇◇파트너스",
    manager: "강서영",
    managerEmail: "seoyoung.kang@diamond.com",
    startDate: "2025-01-01",
    endDate: "2025-12-31",
    employeeCount: 0,
    avgRating: 0,
    wasteRate: 0,
    status: "expired",
    mealCount: 0,
  },
];

export const CONTRACT_STATUS_LABEL: Record<ContractStatus, string> = {
  active: "운영 중",
  "expiring-soon": "만료 임박",
  expired: "만료",
};

export const CONTRACT_STATUS_STYLE: Record<ContractStatus, string> = {
  active: "bg-emerald-100 text-emerald-700",
  "expiring-soon": "bg-amber-100 text-amber-700",
  expired: "bg-zinc-100 text-zinc-500",
};

export function formatContractDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export function daysUntilExpiry(endDate: string): number {
  const diffMs = new Date(endDate).getTime() - Date.now();
  return Math.ceil(diffMs / 86_400_000);
}
