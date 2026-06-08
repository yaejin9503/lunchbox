"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/rate/rating-stars";
import { MobilePageHeader } from "@/components/shared/mobile-page-header";

const COMMENT_MAX = 200;

// Mock today's meal
const todayMeal = {
  date: "2026년 6월 8일 월요일",
  mealType: "lunch" as const,
  image:
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&h=600&fit=crop",
  items: ["닭볶음탕", "흰쌀밥", "시금치나물", "콩자반", "배추김치", "수박"],
};

const mockAverage = 4.3;

export default function RatePage() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const mealTypeLabel = todayMeal.mealType === "lunch" ? "중식" : "석식";
  const canSubmit = rating > 0 && !submitting;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    // TODO: Replace with Supabase insert
    await new Promise((r) => setTimeout(r, 500));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background max-w-[480px] mx-auto flex flex-col">
      <MobilePageHeader title="만족도 평가" />

      <main className="flex-1 px-4 py-4 pb-28 space-y-4">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="space-y-4"
            >
              {/* Meal info card */}
              <Card className="rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="flex gap-3 p-4">
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={todayMeal.image}
                      alt={`${todayMeal.date} ${mealTypeLabel}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        variant="secondary"
                        className="rounded-full text-xs bg-primary/10 text-primary hover:bg-primary/10"
                      >
                        {mealTypeLabel}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {todayMeal.date}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {todayMeal.items.join(" · ")}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Rating */}
              <Card className="rounded-2xl border border-border shadow-sm">
                <CardContent className="p-6">
                  <h2 className="text-base font-semibold text-foreground text-center mb-5">
                    이번 식단은 어땠나요?
                  </h2>
                  <RatingStars value={rating} onChange={setRating} />
                </CardContent>
              </Card>

              {/* Comment */}
              <Card className="rounded-2xl border border-border shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <label
                      htmlFor="comment"
                      className="text-sm font-medium text-foreground"
                    >
                      한줄 평가 <span className="text-muted-foreground font-normal">(선택)</span>
                    </label>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {comment.length}/{COMMENT_MAX}
                    </span>
                  </div>
                  <Textarea
                    id="comment"
                    value={comment}
                    onChange={(e) =>
                      e.target.value.length <= COMMENT_MAX &&
                      setComment(e.target.value)
                    }
                    placeholder="오늘 식단에 대한 한줄 의견을 남겨주세요"
                    rows={3}
                    className="resize-none"
                  />
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              className="pt-8"
            >
              <Card className="rounded-2xl border border-border shadow-sm">
                <CardContent className="p-8 flex flex-col items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
                  >
                    <CheckCircle2 className="h-16 w-16 text-primary" />
                  </motion.div>
                  <h2 className="mt-4 text-xl font-semibold text-foreground">
                    평가 완료!
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    소중한 의견 감사합니다 ✨
                  </p>

                  <div className="mt-6 w-full p-4 rounded-xl bg-muted/50 text-center">
                    <p className="text-xs text-muted-foreground mb-1">내 평가</p>
                    <p className="text-2xl font-semibold text-primary">
                      ⭐ {rating}점
                    </p>
                    <p className="mt-3 text-xs text-muted-foreground">
                      현재 평균{" "}
                      <span className="font-medium text-foreground">
                        {mockAverage.toFixed(1)}점
                      </span>
                    </p>
                  </div>

                  <div className="mt-6 w-full grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => {
                        setSubmitted(false);
                        setRating(0);
                        setComment("");
                      }}
                      className="h-12 rounded-full text-base font-semibold border-primary text-primary hover:bg-primary/10"
                    >
                      다시 평가
                    </Button>
                    <Button
                      render={<Link href="/" />}
                      nativeButton={false}
                      size="lg"
                      className="h-12 rounded-full text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      홈으로
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Sticky submit */}
      {!submitted && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border max-w-[480px] mx-auto">
          <Button
            onClick={handleSubmit}
            disabled={!canSubmit}
            size="lg"
            className="w-full h-12 rounded-full text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
          >
            {submitting ? "제출 중..." : "평가 제출"}
          </Button>
        </div>
      )}
    </div>
  );
}
