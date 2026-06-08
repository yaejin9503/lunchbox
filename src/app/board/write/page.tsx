"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MobilePageHeader } from "@/components/shared/mobile-page-header";

const TITLE_MAX = 60;
const BODY_MAX = 1000;

type WriteCategory = "meal-review" | "general";

const CATEGORY_OPTIONS: { key: WriteCategory; label: string; desc: string }[] = [
  {
    key: "meal-review",
    label: "식단 후기",
    desc: "오늘 점심 어땠어요?",
  },
  {
    key: "general",
    label: "자유",
    desc: "급식 관련 자유 주제",
  },
];

// Mock recent meals to attach
const recentMeals = [
  { id: "m-0608-lunch", label: "6/8 (월) 중식 · 닭볶음탕" },
  { id: "m-0607-lunch", label: "6/7 (일) 중식 · 비빔밥" },
  { id: "m-0605-dinner", label: "6/5 (금) 석식 · 돈까스" },
];

export default function BoardWritePage() {
  const router = useRouter();
  const [category, setCategory] = useState<WriteCategory>("meal-review");
  const [mealId, setMealId] = useState<string>(recentMeals[0].id);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const canSubmit =
    title.trim().length > 0 && body.trim().length > 0 && !submitting;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    // TODO: Replace with Supabase insert
    await new Promise((r) => setTimeout(r, 400));
    router.push("/board");
  };

  return (
    <div className="min-h-screen bg-background max-w-[480px] mx-auto flex flex-col">
      <MobilePageHeader
        title="글쓰기"
        closeIcon="x"
        rightAction={
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmit}
            size="sm"
            className="h-9 px-4 rounded-full text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
          >
            {submitting ? "등록 중..." : "등록"}
          </Button>
        }
      />

      <main className="flex-1 px-4 py-4 space-y-5 pb-20">
        {/* Category */}
        <div>
          <p className="text-sm font-medium text-foreground mb-2">카테고리</p>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORY_OPTIONS.map((opt) => {
              const active = category === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setCategory(opt.key)}
                  className={cn(
                    "p-3 rounded-xl border text-left transition-colors",
                    active
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:bg-muted/40",
                  )}
                >
                  <p
                    className={cn(
                      "text-sm font-semibold",
                      active ? "text-primary" : "text-foreground",
                    )}
                  >
                    {opt.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Meal picker (only for meal-review) */}
        {category === "meal-review" && (
          <div>
            <p className="text-sm font-medium text-foreground mb-2">
              관련 식단
            </p>
            <div className="space-y-2">
              {recentMeals.map((m) => {
                const active = mealId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMealId(m.id)}
                    className={cn(
                      "w-full px-3 py-2.5 rounded-xl border text-left text-sm transition-colors",
                      active
                        ? "border-primary bg-primary/5 text-foreground"
                        : "border-border bg-card text-muted-foreground hover:bg-muted/40",
                    )}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Title */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="title"
              className="text-sm font-medium text-foreground"
            >
              제목
            </label>
            <span className="text-xs text-muted-foreground tabular-nums">
              {title.length}/{TITLE_MAX}
            </span>
          </div>
          <Input
            id="title"
            value={title}
            onChange={(e) =>
              e.target.value.length <= TITLE_MAX && setTitle(e.target.value)
            }
            placeholder="제목을 입력해 주세요"
          />
        </div>

        {/* Body */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="body"
              className="text-sm font-medium text-foreground"
            >
              내용
            </label>
            <span className="text-xs text-muted-foreground tabular-nums">
              {body.length}/{BODY_MAX}
            </span>
          </div>
          <Textarea
            id="body"
            value={body}
            onChange={(e) =>
              e.target.value.length <= BODY_MAX && setBody(e.target.value)
            }
            placeholder="식단에 대한 의견이나 후기를 자유롭게 적어주세요"
            rows={8}
            className="resize-none min-h-[180px]"
          />
        </div>
      </main>
    </div>
  );
}
