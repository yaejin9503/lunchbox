export type NotificationType =
  | "meal-new"
  | "vote-start"
  | "vote-deadline"
  | "rate-reminder"
  | "comment"
  | "system";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  href?: string;
  createdAt: string;
  read: boolean;
}

export const mockNotifications: AppNotification[] = [
  {
    id: "n1",
    type: "vote-deadline",
    title: "투표 마감 1시간 전",
    body: "“다음 주 화요일 중식, 어떤 게 좋아요?” 투표가 1시간 후 마감됩니다.",
    href: "/vote",
    createdAt: new Date(Date.now() - 8 * 60_000).toISOString(),
    read: false,
  },
  {
    id: "n2",
    type: "meal-new",
    title: "이번 주 식단 등록됨",
    body: "한솥푸드가 6월 둘째 주 식단을 등록했습니다.",
    href: "/menu",
    createdAt: new Date(Date.now() - 2 * 3_600_000).toISOString(),
    read: false,
  },
  {
    id: "n3",
    type: "comment",
    title: "내 글에 새 댓글",
    body: "이지현님: 저도 인정… 매콤한 거 너무 좋아요",
    href: "/board/p1",
    createdAt: new Date(Date.now() - 5 * 3_600_000).toISOString(),
    read: false,
  },
  {
    id: "n4",
    type: "rate-reminder",
    title: "오늘 점심은 어땠어요?",
    body: "닭볶음탕 정식에 대한 만족도를 알려주세요.",
    href: "/rate",
    createdAt: new Date(Date.now() - 6 * 3_600_000).toISOString(),
    read: true,
  },
  {
    id: "n5",
    type: "vote-start",
    title: "새 투표가 시작됐어요",
    body: "“특식 메뉴 선호도 조사 (6월)” 투표에 참여해 주세요.",
    href: "/vote",
    createdAt: new Date(Date.now() - 26 * 3_600_000).toISOString(),
    read: true,
  },
  {
    id: "n6",
    type: "comment",
    title: "내 글에 새 댓글",
    body: "박준호님: 수박이 진짜 달았어요 🍉",
    href: "/board/p1",
    createdAt: new Date(Date.now() - 30 * 3_600_000).toISOString(),
    read: true,
  },
  {
    id: "n7",
    type: "system",
    title: "Lunchbox에 오신 걸 환영해요 🥪",
    body: "프로필을 완성하고 알림 설정을 확인해 주세요.",
    href: "/my",
    createdAt: new Date(Date.now() - 5 * 86_400_000).toISOString(),
    read: true,
  },
];

export function groupByDate(items: AppNotification[]) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const weekAgo = new Date(today);
  weekAgo.setDate(today.getDate() - 6);

  const groups: { label: string; items: AppNotification[] }[] = [
    { label: "오늘", items: [] },
    { label: "어제", items: [] },
    { label: "이번 주", items: [] },
    { label: "이전", items: [] },
  ];

  for (const item of items) {
    const d = new Date(item.createdAt);
    if (d >= today) groups[0].items.push(item);
    else if (d >= yesterday) groups[1].items.push(item);
    else if (d >= weekAgo) groups[2].items.push(item);
    else groups[3].items.push(item);
  }

  return groups.filter((g) => g.items.length > 0);
}

export function formatRelativeShort(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diffMs / 60_000);
  if (min < 1) return "방금";
  if (min < 60) return `${min}분`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}시간`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day}일`;
  return new Date(iso).toLocaleDateString("ko-KR", {
    month: "short",
    day: "numeric",
  });
}

export const TYPE_ICON: Record<NotificationType, string> = {
  "meal-new": "🍱",
  "vote-start": "🗳️",
  "vote-deadline": "⏰",
  "rate-reminder": "⭐",
  comment: "💬",
  system: "🥪",
};
