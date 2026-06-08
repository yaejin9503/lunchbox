"use client";

import { use, useMemo } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Clock,
  Users,
  Trophy,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  mockVotes,
  STATUS_LABEL,
  STATUS_STYLE,
  formatRange,
  formatRemainingTime,
  formatStartIn,
  getCompanyNames,
  participationRate,
  totalVotes,
} from "@/lib/mock-vote";
import { Button } from "@/components/ui/button";
import { CatererShell } from "@/components/caterer/caterer-shell";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CatererVoteDetailPage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);
  const vote = useMemo(() => mockVotes.find((v) => v.id === id), [id]);
  if (!vote) return notFound();

  const total = totalVotes(vote);
  const rate = participationRate(vote);
  const companyNames = getCompanyNames(vote.targetCompanyIds);
  const sortedOptions = [...vote.options].sort((a, b) => b.votes - a.votes);
  const winnerVotes = sortedOptions[0]?.votes ?? 0;

  const timeInfo =
    vote.status === "active"
      ? formatRemainingTime(vote.endAt)
      : vote.status === "scheduled"
      ? formatStartIn(vote.startAt)
      : "마감됨";

  return (
    <CatererShell mainClassName="max-w-3xl">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            투표 목록
          </button>

          {/* Header card */}
          <div className="rounded-2xl border border-border bg-card p-5 lg:p-6 mb-4">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h1 className="text-lg lg:text-xl font-semibold text-foreground flex-1">
                {vote.title}
              </h1>
              <span
                className={cn(
                  "shrink-0 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium",
                  STATUS_STYLE[vote.status],
                )}
              >
                {STATUS_LABEL[vote.status]}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
              <InfoStat
                icon={Clock}
                label={
                  vote.status === "active"
                    ? "남은 시간"
                    : vote.status === "scheduled"
                    ? "시작까지"
                    : "기간"
                }
                value={
                  vote.status === "closed"
                    ? formatRange(vote.startAt, vote.endAt)
                    : timeInfo
                }
              />
              <InfoStat
                icon={Users}
                label="참여율"
                value={`${total}/${vote.totalEligible} (${rate}%)`}
              />
              <InfoStat
                icon={Building2}
                label="대상 계약사"
                value={`${companyNames.length}곳`}
              />
            </div>

            {companyNames.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border">
                {companyNames.map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-muted text-xs text-foreground"
                  >
                    {name}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Results */}
          <div className="rounded-2xl border border-border bg-card p-5 lg:p-6 mb-4">
            <h2 className="text-base font-semibold text-foreground mb-4">
              옵션별 결과
            </h2>
            <div className="space-y-4">
              {sortedOptions.map((opt, index) => {
                const pct =
                  total > 0 ? Math.round((opt.votes / total) * 100) : 0;
                const isWinner =
                  vote.status === "closed" &&
                  index === 0 &&
                  opt.votes === winnerVotes &&
                  winnerVotes > 0;

                return (
                  <div key={opt.id}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 text-foreground",
                          isWinner && "font-semibold text-primary",
                        )}
                      >
                        {isWinner && <Trophy className="h-4 w-4" />}
                        {opt.label}
                      </span>
                      <span className="text-muted-foreground tabular-nums">
                        {opt.votes}표 ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          isWinner ? "bg-primary" : "bg-primary/60",
                        )}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2">
            {vote.status === "active" && (
              <>
                <Button variant="outline" size="lg" className="h-11 rounded-full">
                  조기 마감
                </Button>
                <Button
                  render={<Link href={`/caterer/vote/${vote.id}/edit`} />}
                  nativeButton={false}
                  variant="outline"
                  size="lg"
                  className="h-11 rounded-full"
                >
                  수정
                </Button>
              </>
            )}
            {vote.status === "scheduled" && (
              <>
                <Button
                  render={<Link href={`/caterer/vote/${vote.id}/edit`} />}
                  nativeButton={false}
                  variant="outline"
                  size="lg"
                  className="h-11 rounded-full"
                >
                  수정
                </Button>
                <Button
                  variant="destructive"
                  size="lg"
                  className="h-11 rounded-full"
                >
                  삭제
                </Button>
              </>
            )}
            {vote.status === "closed" && (
              <Button variant="outline" size="lg" className="h-11 rounded-full">
                CSV 내보내기
              </Button>
            )}
          </div>
    </CatererShell>
  );
}

interface InfoStatProps {
  icon: typeof Clock;
  label: string;
  value: string;
}

function InfoStat({ icon: Icon, label, value }: InfoStatProps) {
  return (
    <div className="p-3 rounded-xl bg-muted/40">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <p className="text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}
