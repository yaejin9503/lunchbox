"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockCompanies } from "@/lib/mock-vote";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CatererShell } from "@/components/caterer/caterer-shell";

const TITLE_MAX = 80;
const OPTION_MAX = 40;
const MIN_OPTIONS = 2;
const MAX_OPTIONS = 8;

export default function CatererVoteNewPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [options, setOptions] = useState<string[]>(["", ""]);
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("18:00");
  const [companyIds, setCompanyIds] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const validOptionCount = options.filter((o) => o.trim().length > 0).length;
  const canSubmit =
    title.trim().length > 0 &&
    validOptionCount >= MIN_OPTIONS &&
    endDate.length > 0 &&
    endTime.length > 0 &&
    companyIds.length > 0 &&
    !submitting;

  const updateOption = (index: number, value: string) => {
    if (value.length > OPTION_MAX) return;
    setOptions((prev) => prev.map((v, i) => (i === index ? value : v)));
  };

  const addOption = () => {
    if (options.length >= MAX_OPTIONS) return;
    setOptions((prev) => [...prev, ""]);
  };

  const removeOption = (index: number) => {
    if (options.length <= MIN_OPTIONS) return;
    setOptions((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleCompany = (id: string) => {
    setCompanyIds((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id],
    );
  };

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    // TODO: Replace with Supabase insert
    await new Promise((r) => setTimeout(r, 400));
    router.push("/caterer/vote");
  };

  return (
    <CatererShell mainClassName="max-w-2xl">
          <div className="flex items-center justify-between gap-3 mb-6">
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              취소
            </button>
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={!canSubmit}
              size="lg"
              className="h-10 px-5 rounded-full text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
            >
              {submitting ? "등록 중..." : "투표 등록"}
            </Button>
          </div>

          <h1 className="text-xl lg:text-2xl font-semibold text-foreground mb-6">
            새 투표 만들기
          </h1>

          <div className="space-y-6">
            {/* Title */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="title"
                  className="text-sm font-medium text-foreground"
                >
                  투표 질문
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
                placeholder="예: 다음 주 화요일 중식 메뉴 선택"
              />
            </div>

            {/* Options */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-foreground">
                  옵션 ({validOptionCount}개)
                </p>
                <span className="text-xs text-muted-foreground">
                  최소 {MIN_OPTIONS}개 · 최대 {MAX_OPTIONS}개
                </span>
              </div>
              <div className="space-y-2">
                {options.map((opt, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      value={opt}
                      onChange={(e) => updateOption(index, e.target.value)}
                      placeholder={`옵션 ${index + 1}`}
                      className="flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => removeOption(index)}
                      disabled={options.length <= MIN_OPTIONS}
                      className={cn(
                        "h-12 w-12 flex items-center justify-center rounded-xl border border-border transition-colors",
                        options.length <= MIN_OPTIONS
                          ? "text-muted-foreground/40 cursor-not-allowed"
                          : "text-muted-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30",
                      )}
                      aria-label="옵션 삭제"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              {options.length < MAX_OPTIONS && (
                <button
                  type="button"
                  onClick={addOption}
                  className="mt-2 inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  옵션 추가
                </button>
              )}
            </div>

            {/* Deadline */}
            <div>
              <p className="text-sm font-medium text-foreground mb-2">
                마감 일시
              </p>
              <div className="flex gap-2">
                <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="flex-1"
                />
                <Input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-32"
                />
              </div>
            </div>

            {/* Target companies */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-foreground">
                  대상 계약사
                </p>
                <span className="text-xs text-muted-foreground">
                  {companyIds.length}곳 선택됨
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {mockCompanies.map((c) => {
                  const selected = companyIds.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleCompany(c.id)}
                      className={cn(
                        "px-3 py-2 rounded-full text-sm font-medium border transition-colors",
                        selected
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-card border-border text-muted-foreground hover:bg-muted",
                      )}
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() =>
                  setCompanyIds(
                    companyIds.length === mockCompanies.length
                      ? []
                      : mockCompanies.map((c) => c.id),
                  )
                }
                className="mt-2 text-xs text-primary hover:underline"
              >
                {companyIds.length === mockCompanies.length
                  ? "전체 해제"
                  : "전체 선택"}
              </button>
            </div>
          </div>
    </CatererShell>
  );
}
