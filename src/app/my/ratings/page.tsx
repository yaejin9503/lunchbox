"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageSquare, Pencil, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatMealDate,
  mockMyRatings,
  type MyRatingItem,
} from "@/lib/mock-my";
import { EmptyState } from "@/components/shared/empty-state";
import { MobilePageHeader } from "@/components/shared/mobile-page-header";

export default function MyRatingsPage() {
  const stats = useMemo(() => {
    const total = mockMyRatings.length;
    const avg =
      mockMyRatings.reduce((s, r) => s + r.rating, 0) / Math.max(total, 1);
    const withComment = mockMyRatings.filter((r) => r.comment).length;
    return {
      total,
      avg: avg.toFixed(1),
      withComment,
    };
  }, []);

  return (
    <div className="min-h-screen bg-background max-w-[480px] mx-auto pb-8">
      <MobilePageHeader title="내 만족도 평가" />

      <main>
        {/* Stats card */}
        <section className="px-4 py-4">
          <div className="grid grid-cols-3 gap-2 rounded-2xl border border-border bg-card p-4">
            <Stat label="평가 수" value={`${stats.total}건`} />
            <Stat label="평균 점수" value={`⭐ ${stats.avg}`} accent="text-amber-600" />
            <Stat label="코멘트" value={`${stats.withComment}건`} />
          </div>
        </section>

        {/* List */}
        {mockMyRatings.length === 0 ? (
          <EmptyState
            emoji="⭐"
            title="아직 평가 내역이 없어요"
            cta={{ label: "지금 평가하기", href: "/rate" }}
          />
        ) : (
          <ul className="divide-y divide-border">
            {mockMyRatings.map((r) => (
              <li key={r.id}>
                <RatingRow rating={r} />
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

interface StatProps {
  label: string;
  value: string;
  accent?: string;
}

function Stat({ label, value, accent }: StatProps) {
  return (
    <div className="text-center">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className={cn("text-base font-semibold", accent || "text-foreground")}>
        {value}
      </p>
    </div>
  );
}

function RatingRow({ rating: r }: { rating: MyRatingItem }) {
  const mealTypeLabel = r.mealType === "lunch" ? "중식" : "석식";

  return (
    <div className="px-4 py-4">
      <div className="flex gap-3">
        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl">
          <Image
            src={r.mealImage}
            alt={r.mealName}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
              {mealTypeLabel}
            </span>
            <span className="text-xs text-muted-foreground">
              {formatMealDate(r.date)}
            </span>
          </div>
          <p className="text-sm font-medium text-foreground line-clamp-1 mb-1.5">
            {r.mealName}
          </p>
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={cn(
                  "h-3.5 w-3.5",
                  s <= r.rating
                    ? "fill-amber-400 text-amber-400"
                    : "fill-muted text-muted",
                )}
              />
            ))}
            <span className="ml-1 text-xs font-medium text-foreground tabular-nums">
              {r.rating}.0
            </span>
            {r.canEdit && (
              <Link
                href="/rate"
                className="ml-auto inline-flex items-center gap-1 text-xs text-primary font-medium hover:underline"
              >
                <Pencil className="h-3 w-3" />
                수정
              </Link>
            )}
          </div>
        </div>
      </div>

      {r.comment && (
        <div className="mt-3 ml-19 flex items-start gap-2 px-3 py-2 rounded-lg bg-muted/40">
          <MessageSquare className="h-3.5 w-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
          <p className="text-xs text-foreground leading-relaxed">{r.comment}</p>
        </div>
      )}
    </div>
  );
}
