"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Clock, Trash2 } from "lucide-react";

type ActionItem = {
  id: string;
  type: "critical" | "warning" | "info";
  icon: typeof AlertTriangle;
  title: string;
  ctaLabel: string;
  href: string;
};

interface ActionCardsProps {
  items?: ActionItem[];
}

const defaultItems: ActionItem[] = [
  {
    id: "dinner-missing",
    type: "critical",
    icon: AlertTriangle,
    title: "오늘 석식 식단 미등록",
    ctaLabel: "지금 등록",
    href: "/caterer/menu/register",
  },
  {
    id: "waste-missing",
    type: "warning",
    icon: Trash2,
    title: "어제 잔반 미입력 (3건)",
    ctaLabel: "입력하기",
    href: "/caterer/waste/input",
  },
  {
    id: "vote-deadline",
    type: "info",
    icon: Clock,
    title: "투표 마감 1시간 전 - 결과 확인",
    ctaLabel: "결과 보기",
    href: "/caterer/vote/results",
  },
];

const typeStyles = {
  critical: {
    bg: "bg-red-50",
    border: "border-l-4 border-l-destructive",
    iconColor: "text-destructive",
    buttonVariant: "destructive" as const,
  },
  warning: {
    bg: "bg-amber-50",
    border: "border-l-4 border-l-amber-500",
    iconColor: "text-amber-600",
    buttonVariant: "outline" as const,
  },
  info: {
    bg: "bg-orange-50",
    border: "border-l-4 border-l-primary",
    iconColor: "text-primary",
    buttonVariant: "default" as const,
  },
};

export function ActionCards({ items = defaultItems }: ActionCardsProps) {
  if (items.length === 0) return null;

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-foreground">할 일</h2>
      <div className="space-y-3">
        {items.map((item) => {
          const Icon = item.icon;
          const styles = typeStyles[item.type];
          return (
            <Card
              key={item.id}
              className={`rounded-2xl ${styles.bg} ${styles.border} border-t border-r border-b border-border overflow-hidden`}
            >
              <CardContent className="p-4 flex items-center gap-4">
                <div className={`p-2 rounded-full ${styles.bg}`}>
                  <Icon className={`h-5 w-5 ${styles.iconColor}`} />
                </div>
                <p className="flex-1 font-medium text-foreground">{item.title}</p>
                <Button
                  render={<Link href={item.href} />}
                  nativeButton={false}
                  variant={styles.buttonVariant}
                  size="sm"
                >
                  {item.ctaLabel}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
