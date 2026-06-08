"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Check, X, TrendingDown, Vote, Star } from "lucide-react";

interface KPICardsProps {
  isLoading?: boolean;
  lunchRegistered?: boolean;
  dinnerRegistered?: boolean;
  wasteKg?: number;
  wastePercent?: number;
  wasteTrend?: number;
  activeVotes?: number;
  nextVoteLabel?: string;
  nextVoteDeadline?: string;
  avgRating?: number;
  ratingTrend?: number[];
}

export function KPICards({
  isLoading = false,
  lunchRegistered = true,
  dinnerRegistered = false,
  wasteKg = 14.2,
  wastePercent = 12.4,
  wasteTrend = -2.1,
  activeVotes = 2,
  nextVoteLabel = "다음 주 메뉴 투표",
  nextVoteDeadline = "3시간 후 마감",
  avgRating = 4.2,
  ratingTrend = [3.8, 4.0, 4.1, 4.3, 4.2, 4.4, 4.2],
}: KPICardsProps) {
  if (isLoading) {
    return <KPICardsSkeleton />;
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Menu Registration Status */}
      <Card className="rounded-2xl border border-border bg-card">
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground mb-3">오늘 식단 등록</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {lunchRegistered ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <X className="h-4 w-4 text-destructive" />
              )}
              <span className={lunchRegistered ? "text-foreground" : "text-destructive font-medium"}>
                중식 {lunchRegistered ? "등록 완료" : "미등록"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {dinnerRegistered ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <X className="h-4 w-4 text-destructive" />
              )}
              <span className={dinnerRegistered ? "text-foreground" : "text-destructive font-medium"}>
                석식 {dinnerRegistered ? "등록 완료" : "미등록"}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Waste Amount */}
      <Card className="rounded-2xl border border-border bg-card">
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground mb-2">어제 잔반량</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-semibold text-foreground">{wasteKg}kg</span>
            <span className="text-sm text-muted-foreground">({wastePercent}%)</span>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <TrendingDown className={`h-4 w-4 ${wasteTrend < 0 ? "text-green-600" : "text-destructive"}`} />
            <span className={`text-sm ${wasteTrend < 0 ? "text-green-600" : "text-destructive"}`}>
              전주 대비 {Math.abs(wasteTrend)}%p
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Active Votes */}
      <Card className="rounded-2xl border border-border bg-card">
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground mb-2">진행 중 투표</p>
          <div className="flex items-center gap-2 mb-2">
            <Vote className="h-5 w-5 text-primary" />
            <span className="text-2xl font-semibold text-foreground">{activeVotes}건</span>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-1">
            {nextVoteLabel} - {nextVoteDeadline}
          </p>
        </CardContent>
      </Card>

      {/* Average Rating */}
      <Card className="rounded-2xl border border-border bg-card">
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground mb-2">이번 주 평균 만족도</p>
          <div className="flex items-center gap-2 mb-2">
            <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
            <span className="text-2xl font-semibold text-foreground">{avgRating}</span>
          </div>
          {/* Mini sparkline */}
          <div className="flex items-end gap-0.5 h-6">
            {ratingTrend.map((value, idx) => (
              <div
                key={idx}
                className="flex-1 bg-primary/20 rounded-sm"
                style={{ height: `${(value / 5) * 100}%` }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function KPICardsSkeleton() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, i) => (
        <Card key={i} className="rounded-2xl border border-border bg-card">
          <CardContent className="p-4">
            <Skeleton className="h-4 w-24 mb-3" />
            <Skeleton className="h-8 w-20 mb-2" />
            <Skeleton className="h-4 w-32" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
