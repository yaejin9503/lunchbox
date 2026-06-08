export type PostCategory = "meal-review" | "notice" | "general";

export interface PostComment {
  id: string;
  author: string;
  body: string;
  createdAt: string;
}

export interface Post {
  id: string;
  category: PostCategory;
  title: string;
  body: string;
  author: string;
  createdAt: string;
  likeCount: number;
  meal?: {
    date: string;
    mealType: "lunch" | "dinner";
    menuPreview: string;
  };
  comments: PostComment[];
}

export const mockPosts: Post[] = [
  {
    id: "p1",
    category: "meal-review",
    title: "오늘 닭볶음탕 진짜 맛있었어요!",
    body: "양념이 매콤하니 딱 좋더라구요. 매주 화요일 점심은 항상 기대됩니다. 다음주에도 비슷한 메뉴 부탁드려요 😊",
    author: "김민수",
    createdAt: "2026-06-08T12:34:00",
    likeCount: 8,
    meal: {
      date: "2026-06-08",
      mealType: "lunch",
      menuPreview: "닭볶음탕 · 흰쌀밥 · 시금치나물 · 콩자반 · 배추김치 · 수박",
    },
    comments: [
      {
        id: "c1",
        author: "이지현",
        body: "저도 인정… 매콤한 거 너무 좋아요",
        createdAt: "2026-06-08T13:01:00",
      },
      {
        id: "c2",
        author: "박준호",
        body: "수박이 진짜 달았어요 🍉",
        createdAt: "2026-06-08T13:15:00",
      },
    ],
  },
  {
    id: "p2",
    category: "notice",
    title: "[공지] 6월 셋째 주 식단표 안내",
    body: "이번 주 식단은 계절 특식이 포함되어 있습니다. 수요일에는 전복죽이 제공될 예정이에요. 알레르기 정보는 각 식단 상세에서 확인해 주세요.",
    author: "○○푸드 운영팀",
    createdAt: "2026-06-08T09:00:00",
    likeCount: 3,
    comments: [],
  },
  {
    id: "p3",
    category: "meal-review",
    title: "시금치나물이 살짝 짜요",
    body: "맛은 있는데 조금만 덜 짜면 더 좋을 것 같아요. 다른 분들은 어떠셨나요?",
    author: "이지현",
    createdAt: "2026-06-07T14:22:00",
    likeCount: 5,
    meal: {
      date: "2026-06-07",
      mealType: "lunch",
      menuPreview: "비빔밥 · 미역국 · 시금치나물 · 깍두기 · 요거트",
    },
    comments: [
      {
        id: "c3",
        author: "운영팀",
        body: "피드백 감사합니다. 다음 주에 간 조절하겠습니다 🙇",
        createdAt: "2026-06-07T15:10:00",
      },
    ],
  },
  {
    id: "p4",
    category: "meal-review",
    title: "돈까스 소스 새로 바뀐 거 너무 맛있어요",
    body: "이전보다 훨씬 풍부한 맛이에요. 새 소스 계속 가주세요!!",
    author: "박준호",
    createdAt: "2026-06-05T19:45:00",
    likeCount: 12,
    meal: {
      date: "2026-06-05",
      mealType: "dinner",
      menuPreview: "돈까스 · 샐러드 · 미소된장국 · 단무지",
    },
    comments: [],
  },
  {
    id: "p5",
    category: "notice",
    title: "[공지] 잔반 줄이기 캠페인 6/15 시작",
    body: "잔반량을 함께 줄여보아요. 자세한 내용은 사내 공지 채널에서 확인 가능합니다.",
    author: "○○푸드 운영팀",
    createdAt: "2026-06-04T10:00:00",
    likeCount: 7,
    comments: [],
  },
];

export function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60_000);
  if (diffMin < 1) return "방금 전";
  if (diffMin < 60) return `${diffMin}분 전`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}시간 전`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}일 전`;
  return date.toLocaleDateString("ko-KR", {
    month: "short",
    day: "numeric",
  });
}

export const CATEGORY_LABEL: Record<PostCategory, string> = {
  "meal-review": "식단 후기",
  notice: "공지",
  general: "자유",
};

export const CATEGORY_STYLE: Record<PostCategory, string> = {
  "meal-review": "bg-primary/10 text-primary",
  notice: "bg-blue-100 text-blue-700",
  general: "bg-zinc-100 text-zinc-700",
};
