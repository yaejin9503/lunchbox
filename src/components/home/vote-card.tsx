"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface VoteOption {
  label: string;
  votes: number;
  percentage: number;
}

interface VoteCardProps {
  title?: string;
  deadline?: string;
  options?: VoteOption[];
  totalVotes?: number;
}

export function VoteCard({
  title = "다음 주 특식 메뉴 투표",
  deadline = "마감 3시간 전",
  options = [
    { label: "🍕 피자 파티", votes: 42, percentage: 62 },
    { label: "🍣 초밥 세트", votes: 26, percentage: 38 },
  ],
  totalVotes = 68,
}: VoteCardProps) {
  return (
    <Card className="rounded-2xl border border-primary/30 bg-primary/5 shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-foreground">참여 중인 투표</h3>
          <Badge variant="destructive" className="text-xs">
            {deadline}
          </Badge>
        </div>
        <p className="text-sm font-medium text-foreground mb-4">{title}</p>
        <div className="space-y-3">
          {options.map((option, index) => (
            <div key={index} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">{option.label}</span>
                <span className="text-muted-foreground">{option.percentage}%</span>
              </div>
              <Progress value={option.percentage} className="h-2" />
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-3 mb-4">
          총 {totalVotes}명 참여
        </p>
        <Button
          render={<Link href="/vote" />}
          nativeButton={false}
          size="lg"
          className="w-full h-12 rounded-full text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          투표하기
        </Button>
      </CardContent>
    </Card>
  );
}
