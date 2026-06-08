"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface VoteResult {
  id: string;
  name: string;
  votes: number;
  percentage: number;
}

interface VotePreviewProps {
  results: VoteResult[];
  totalVotes: number;
  selectedId?: string;
}

export function VotePreview({
  results,
  totalVotes,
  selectedId,
}: VotePreviewProps) {
  return (
    <Card className="rounded-2xl border border-border bg-card shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">현재 투표 현황</h3>
          <span className="text-sm text-muted-foreground">
            {totalVotes}명 참여
          </span>
        </div>
        <div className="space-y-3">
          {results.map((result) => (
            <div key={result.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span
                  className={`${
                    result.id === selectedId
                      ? "text-primary font-medium"
                      : "text-foreground"
                  }`}
                >
                  {result.name}
                  {result.id === selectedId && " (내 선택)"}
                </span>
                <span className="text-muted-foreground font-medium">
                  {result.percentage}%
                </span>
              </div>
              <Progress
                value={result.percentage}
                className={`h-2 ${
                  result.id === selectedId ? "[&>div]:bg-primary" : ""
                }`}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
