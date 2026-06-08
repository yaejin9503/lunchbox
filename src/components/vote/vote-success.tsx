"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Trophy } from "lucide-react";

interface VoteResult {
  id: string;
  name: string;
  votes: number;
  percentage: number;
}

interface VoteSuccessProps {
  results: VoteResult[];
  totalVotes: number;
  selectedId?: string;
  isClosed?: boolean;
  onChangeVote?: () => void;
}

export function VoteSuccess({
  results,
  totalVotes,
  selectedId,
  isClosed = false,
  onChangeVote,
}: VoteSuccessProps) {
  const sortedResults = [...results].sort((a, b) => b.percentage - a.percentage);
  const winnerId = sortedResults[0]?.id;

  return (
    <div className="space-y-4">
      {/* Success message */}
      {!isClosed && (
        <Card className="rounded-2xl border border-primary/30 bg-primary/5 shadow-sm">
          <CardContent className="p-5 text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-3">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-1">
              투표 완료!
            </h3>
            <p className="text-sm text-muted-foreground">
              소중한 의견 감사합니다
            </p>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      <Card className="rounded-2xl border border-border bg-card shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">
              {isClosed ? "최종 투표 결과" : "현재 투표 현황"}
            </h3>
            <span className="text-sm text-muted-foreground">
              {totalVotes}명 참여
            </span>
          </div>
          <div className="space-y-4">
            {sortedResults.map((result, index) => {
              const isWinner = isClosed && result.id === winnerId;
              const isMyChoice = result.id === selectedId;

              return (
                <div key={result.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span
                      className={`flex items-center gap-1.5 ${
                        isWinner
                          ? "text-primary font-semibold"
                          : isMyChoice
                          ? "text-primary font-medium"
                          : "text-foreground"
                      }`}
                    >
                      {isWinner && (
                        <Trophy className="h-4 w-4 text-primary" />
                      )}
                      {result.name}
                      {isMyChoice && !isClosed && " (내 선택)"}
                    </span>
                    <span
                      className={`font-medium ${
                        isWinner ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {result.percentage}%
                    </span>
                  </div>
                  <Progress
                    value={result.percentage}
                    className={`h-2.5 ${
                      isWinner || isMyChoice ? "[&>div]:bg-primary" : ""
                    }`}
                  />
                  <p className="text-xs text-muted-foreground">
                    {result.votes}표
                  </p>
                </div>
              );
            })}
          </div>

          {/* Change vote link */}
          {!isClosed && onChangeVote && (
            <button
              onClick={onChangeVote}
              className="mt-4 text-sm text-primary hover:underline font-medium"
            >
              투표 변경하기
            </button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
