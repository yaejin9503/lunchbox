"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, AlertTriangle, Handshake } from "lucide-react";

type ActivityType = "comment" | "warning" | "contract";

type ActivityItem = {
  id: string;
  type: ActivityType;
  content: string;
  time: string;
};

interface ActivityFeedProps {
  items?: ActivityItem[];
}

const defaultItems: ActivityItem[] = [
  {
    id: "1",
    type: "comment",
    content: "한국회사 김민수님: 오늘 닭볶음탕 맛있어요! 4.5점",
    time: "3분 전",
  },
  {
    id: "2",
    type: "warning",
    content: "ABC회사 어제 잔반 15.8% (임계치 초과)",
    time: "15분 전",
  },
  {
    id: "3",
    type: "contract",
    content: "신규 계약: 테크스타트업 (직원 42명)",
    time: "1시간 전",
  },
  {
    id: "4",
    type: "comment",
    content: "DEF건설 이영희님: 김치찌개 간이 조금 짰어요 3.5점",
    time: "2시간 전",
  },
  {
    id: "5",
    type: "comment",
    content: "한국회사 박철수님: 오늘 반찬 구성 좋았습니다! 4.0점",
    time: "3시간 전",
  },
];

const typeConfig = {
  comment: {
    icon: MessageSquare,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  warning: {
    icon: AlertTriangle,
    iconColor: "text-amber-500",
    bgColor: "bg-amber-50",
  },
  contract: {
    icon: Handshake,
    iconColor: "text-green-500",
    bgColor: "bg-green-50",
  },
};

export function ActivityFeed({ items = defaultItems }: ActivityFeedProps) {
  return (
    <Card className="rounded-2xl border border-border bg-card h-fit">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">최근 활동</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          {items.map((item) => {
            const config = typeConfig[item.type];
            const Icon = config.icon;
            return (
              <div key={item.id} className="flex items-start gap-3">
                <div className={`p-1.5 rounded-full ${config.bgColor} shrink-0`}>
                  <Icon className={`h-4 w-4 ${config.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground line-clamp-2">{item.content}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
                </div>
              </div>
            );
          })}
        </div>
        <Link
          href="/caterer/activity"
          className="block text-sm text-primary font-medium mt-4 hover:underline"
        >
          전체 보기
        </Link>
      </CardContent>
    </Card>
  );
}
