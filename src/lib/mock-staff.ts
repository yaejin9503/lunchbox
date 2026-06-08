export type InviteStatus = "available" | "used" | "expired";

export interface Employee {
  id: string;
  name: string;
  email: string;
  joinedAt: string;
  lastActiveAt: string;
  isActive: boolean;
}

export interface InviteCode {
  id: string;
  code: string;
  status: InviteStatus;
  createdAt: string;
  expiresAt: string;
  usedBy?: string;
  usedAt?: string;
}

export const mockEmployees: Employee[] = [
  {
    id: "e1",
    name: "김민수",
    email: "minsoo.kim@abctech.com",
    joinedAt: "2026-03-12",
    lastActiveAt: "2026-06-08T09:42:00",
    isActive: true,
  },
  {
    id: "e2",
    name: "이지현",
    email: "jihyun.lee@abctech.com",
    joinedAt: "2026-03-12",
    lastActiveAt: "2026-06-08T12:15:00",
    isActive: true,
  },
  {
    id: "e3",
    name: "박준호",
    email: "junho.park@abctech.com",
    joinedAt: "2026-03-15",
    lastActiveAt: "2026-06-07T18:22:00",
    isActive: true,
  },
  {
    id: "e4",
    name: "최서윤",
    email: "seoyoon.choi@abctech.com",
    joinedAt: "2026-04-02",
    lastActiveAt: "2026-06-08T11:08:00",
    isActive: true,
  },
  {
    id: "e5",
    name: "정도윤",
    email: "doyun.jung@abctech.com",
    joinedAt: "2026-04-22",
    lastActiveAt: "2026-05-30T14:30:00",
    isActive: false,
  },
  {
    id: "e6",
    name: "강하늘",
    email: "haneul.kang@abctech.com",
    joinedAt: "2026-05-01",
    lastActiveAt: "2026-06-08T08:55:00",
    isActive: true,
  },
  {
    id: "e7",
    name: "윤지우",
    email: "jiwoo.yoon@abctech.com",
    joinedAt: "2026-05-14",
    lastActiveAt: "2026-06-07T19:10:00",
    isActive: true,
  },
  {
    id: "e8",
    name: "한예린",
    email: "yerin.han@abctech.com",
    joinedAt: "2026-06-01",
    lastActiveAt: "2026-06-08T10:30:00",
    isActive: true,
  },
];

export const mockInviteCodes: InviteCode[] = [
  {
    id: "ic1",
    code: "ABC-7K3M-9P2",
    status: "available",
    createdAt: "2026-06-05",
    expiresAt: "2026-06-15",
  },
  {
    id: "ic2",
    code: "ABC-4N8R-1J5",
    status: "available",
    createdAt: "2026-06-05",
    expiresAt: "2026-06-15",
  },
  {
    id: "ic3",
    code: "ABC-2H6V-8L7",
    status: "available",
    createdAt: "2026-06-07",
    expiresAt: "2026-06-21",
  },
  {
    id: "ic4",
    code: "ABC-9T4X-3K2",
    status: "used",
    createdAt: "2026-05-25",
    expiresAt: "2026-06-08",
    usedBy: "한예린",
    usedAt: "2026-06-01",
  },
  {
    id: "ic5",
    code: "ABC-6F1Y-7M9",
    status: "used",
    createdAt: "2026-05-10",
    expiresAt: "2026-05-24",
    usedBy: "윤지우",
    usedAt: "2026-05-14",
  },
  {
    id: "ic6",
    code: "ABC-3W2Q-5B8",
    status: "expired",
    createdAt: "2026-04-15",
    expiresAt: "2026-04-29",
  },
];

const ALPHABET = "ABCDEFGHJKMNPQRSTVWXYZ23456789"; // no confusing chars

export function generateInviteCode(prefix = "ABC"): string {
  const segment = (n: number) =>
    Array.from(
      { length: n },
      () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)],
    ).join("");
  return `${prefix}-${segment(4)}-${segment(3)}`;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ko-KR", {
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  });
}

export function formatRelative(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const diffMin = Math.floor(diffMs / 60_000);
  if (diffMin < 1) return "방금 전";
  if (diffMin < 60) return `${diffMin}분 전`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}시간 전`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}일 전`;
  return formatDate(iso);
}

export const INVITE_STATUS_LABEL: Record<InviteStatus, string> = {
  available: "사용 가능",
  used: "사용됨",
  expired: "만료",
};

export const INVITE_STATUS_STYLE: Record<InviteStatus, string> = {
  available: "bg-emerald-100 text-emerald-700",
  used: "bg-blue-100 text-blue-700",
  expired: "bg-zinc-100 text-zinc-500",
};
