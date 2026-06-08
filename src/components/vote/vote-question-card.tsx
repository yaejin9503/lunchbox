"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";

interface VoteQuestionCardProps {
  question: string;
  remainingTime: string;
  isClosed?: boolean;
}

export function VoteQuestionCard({
  question,
  remainingTime,
  isClosed = false,
}: VoteQuestionCardProps) {
  return (
    <Card className="rounded-2xl border border-border bg-card shadow-sm">
      <CardContent className="p-5">
        <h2 className="text-lg font-semibold text-foreground mb-3 text-balance">
          {question}
        </h2>
        <Badge
          variant={isClosed ? "secondary" : "destructive"}
          className="text-xs font-medium gap-1.5"
        >
          <Clock className="h-3 w-3" />
          {isClosed ? "투표 마감" : `마감까지 ${remainingTime}`}
        </Badge>
      </CardContent>
    </Card>
  );
}
