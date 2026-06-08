export type VoteStatus = "active" | "closed" | "scheduled";

export interface VoteOption {
  id: string;
  label: string;
  imageUrl?: string;
  votes: number;
}

export interface Vote {
  id: string;
  title: string;
  status: VoteStatus;
  options: VoteOption[];
  startAt: string; // ISO
  endAt: string; // ISO
  targetCompanyIds: string[];
  totalEligible: number;
}

export interface Company {
  id: string;
  name: string;
}

export const mockCompanies: Company[] = [
  { id: "co-1", name: "ABC테크" },
  { id: "co-2", name: "○○회사" },
  { id: "co-3", name: "△△테크" },
  { id: "co-4", name: "□□상사" },
];

export const mockVotes: Vote[] = [
  {
    id: "v1",
    title: "다음 주 화요일 중식, 어떤 게 좋아요?",
    status: "active",
    startAt: "2026-06-07T09:00:00",
    endAt: "2026-06-09T18:00:00",
    targetCompanyIds: ["co-1", "co-2"],
    totalEligible: 120,
    options: [
      { id: "o1", label: "돈까스 정식", votes: 42 },
      { id: "o2", label: "비빔밥 & 육개장", votes: 38 },
      { id: "o3", label: "짜장면 & 탕수육", votes: 28 },
      { id: "o4", label: "치킨 샐러드 볼", votes: 12 },
    ],
  },
  {
    id: "v2",
    title: "특식 메뉴 선호도 조사 (6월)",
    status: "active",
    startAt: "2026-06-05T09:00:00",
    endAt: "2026-06-10T12:00:00",
    targetCompanyIds: ["co-1", "co-2", "co-3", "co-4"],
    totalEligible: 250,
    options: [
      { id: "o5", label: "🍕 피자 파티", votes: 88 },
      { id: "o6", label: "🍣 초밥 세트", votes: 72 },
      { id: "o7", label: "🥩 스테이크 정식", votes: 45 },
    ],
  },
  {
    id: "v3",
    title: "여름 보양식, 무엇이 좋을까요?",
    status: "closed",
    startAt: "2026-05-25T09:00:00",
    endAt: "2026-06-01T18:00:00",
    targetCompanyIds: ["co-2", "co-3"],
    totalEligible: 180,
    options: [
      { id: "o8", label: "삼계탕", votes: 92 },
      { id: "o9", label: "장어구이 정식", votes: 58 },
      { id: "o10", label: "냉면 세트", votes: 24 },
    ],
  },
  {
    id: "v4",
    title: "5월 새 메뉴 만족도",
    status: "closed",
    startAt: "2026-05-01T09:00:00",
    endAt: "2026-05-15T18:00:00",
    targetCompanyIds: ["co-1"],
    totalEligible: 80,
    options: [
      { id: "o11", label: "매우 만족", votes: 32 },
      { id: "o12", label: "만족", votes: 28 },
      { id: "o13", label: "보통", votes: 12 },
      { id: "o14", label: "불만족", votes: 4 },
    ],
  },
  {
    id: "v5",
    title: "다음 달 신메뉴 후보 (7월)",
    status: "scheduled",
    startAt: "2026-06-15T09:00:00",
    endAt: "2026-06-22T18:00:00",
    targetCompanyIds: ["co-1", "co-2", "co-3", "co-4"],
    totalEligible: 250,
    options: [
      { id: "o15", label: "옵션 A", votes: 0 },
      { id: "o16", label: "옵션 B", votes: 0 },
      { id: "o17", label: "옵션 C", votes: 0 },
    ],
  },
];

export const STATUS_LABEL: Record<VoteStatus, string> = {
  active: "진행 중",
  closed: "마감",
  scheduled: "예정",
};

export const STATUS_STYLE: Record<VoteStatus, string> = {
  active: "bg-primary/10 text-primary",
  closed: "bg-zinc-100 text-zinc-600",
  scheduled: "bg-blue-100 text-blue-700",
};

export function totalVotes(vote: Vote): number {
  return vote.options.reduce((sum, opt) => sum + opt.votes, 0);
}

export function participationRate(vote: Vote): number {
  const total = totalVotes(vote);
  return vote.totalEligible > 0
    ? Math.round((total / vote.totalEligible) * 100)
    : 0;
}

export function getCompanyNames(ids: string[]): string[] {
  return ids
    .map((id) => mockCompanies.find((c) => c.id === id)?.name)
    .filter((v): v is string => Boolean(v));
}

export function formatRemainingTime(endIso: string): string {
  const diffMs = new Date(endIso).getTime() - Date.now();
  if (diffMs <= 0) return "마감";
  const totalMin = Math.floor(diffMs / 60_000);
  const days = Math.floor(totalMin / (60 * 24));
  if (days >= 1) return `${days}일 남음`;
  const hours = Math.floor(totalMin / 60);
  if (hours >= 1) return `${hours}시간 남음`;
  return `${totalMin}분 남음`;
}

export function formatStartIn(startIso: string): string {
  const diffMs = new Date(startIso).getTime() - Date.now();
  if (diffMs <= 0) return "시작됨";
  const totalMin = Math.floor(diffMs / 60_000);
  const days = Math.floor(totalMin / (60 * 24));
  if (days >= 1) return `${days}일 후 시작`;
  const hours = Math.floor(totalMin / 60);
  if (hours >= 1) return `${hours}시간 후 시작`;
  return `${totalMin}분 후 시작`;
}

export function formatRange(startIso: string, endIso: string): string {
  const fmt = new Intl.DateTimeFormat("ko-KR", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `${fmt.format(new Date(startIso))} ~ ${fmt.format(new Date(endIso))}`;
}
