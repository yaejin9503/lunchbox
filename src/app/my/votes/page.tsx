"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatVoteDate,
  mockMyVotes,
  MY_VOTE_STATUS_LABEL,
  MY_VOTE_STATUS_STYLE,
  type MyVoteItem,
} from "@/lib/mock-my";
import { EmptyState } from "@/components/shared/empty-state";
import { MobilePageHeader } from "@/components/shared/mobile-page-header";
import { TabBar } from "@/components/shared/tab-bar";

type Filter = "all" | "active" | "past";

export default function MyVotesPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const active = mockMyVotes.filter((v) =>
      v.status.startsWith("active"),
    ).length;
    const past = mockMyVotes.filter(
      (v) => v.status === "participated" || v.status === "missed",
    ).length;
    return { all: mockMyVotes.length, active, past };
  }, []);

  const filtered = useMemo(() => {
    if (filter === "active")
      return mockMyVotes.filter((v) => v.status.startsWith("active"));
    if (filter === "past")
      return mockMyVotes.filter(
        (v) => v.status === "participated" || v.status === "missed",
      );
    return mockMyVotes;
  }, [filter]);

  return (
    <div className="min-h-screen bg-background max-w-[480px] mx-auto pb-8">
      <MobilePageHeader title="내 투표 내역">
        <div className="px-4 pb-3">
          <TabBar
            tabs={[
              { key: "all", label: "전체", count: counts.all },
              { key: "active", label: "진행 중", count: counts.active },
              { key: "past", label: "지난 투표", count: counts.past },
            ]}
            value={filter}
            onChange={(k) => setFilter(k as Filter)}
          />
        </div>
      </MobilePageHeader>

      <main>
        {filtered.length === 0 ? (
          <EmptyState emoji="🗳️" title="해당하는 투표가 없어요" />
        ) : (
          <ul className="divide-y divide-border">
            {filtered.map((v) => (
              <li key={v.id}>
                <VoteRow vote={v} />
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}


function VoteRow({ vote: v }: { vote: MyVoteItem }) {
  const isActive = v.status.startsWith("active");
  const myChoiceWon =
    v.status === "participated" &&
    v.myChoice &&
    v.winnerLabel &&
    v.myChoice === v.winnerLabel;

  return (
    <Link
      href={`/vote`}
      className="block px-4 py-4 hover:bg-muted/40 active:bg-muted/60 transition-colors"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <p className="flex-1 font-medium text-foreground line-clamp-2 leading-snug">
          {v.title}
        </p>
        <span
          className={cn(
            "shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium",
            MY_VOTE_STATUS_STYLE[v.status],
          )}
        >
          {MY_VOTE_STATUS_LABEL[v.status]}
        </span>
      </div>

      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
        <span>{formatVoteDate(v.endAt)}</span>
        <span>·</span>
        <span>{v.totalVoters}명 참여</span>
      </div>

      {(v.myChoice || v.winnerLabel) && (
        <div className="rounded-lg bg-muted/40 px-3 py-2 space-y-1">
          {v.myChoice && (
            <p className="text-xs">
              <span className="text-muted-foreground">내 선택: </span>
              <span className="font-medium text-foreground">{v.myChoice}</span>
              {v.myChoicePct !== undefined && (
                <span className="text-muted-foreground"> ({v.myChoicePct}%)</span>
              )}
            </p>
          )}
          {!isActive && v.winnerLabel && (
            <p className="inline-flex items-center gap-1 text-xs">
              <Trophy
                className={cn(
                  "h-3.5 w-3.5",
                  myChoiceWon ? "text-primary" : "text-amber-600",
                )}
              />
              <span className="text-muted-foreground">1위: </span>
              <span
                className={cn(
                  "font-medium",
                  myChoiceWon ? "text-primary" : "text-foreground",
                )}
              >
                {v.winnerLabel}
              </span>
              {myChoiceWon && (
                <span className="text-primary font-semibold ml-1">
                  내 선택 적중!
                </span>
              )}
            </p>
          )}
        </div>
      )}
    </Link>
  );
}
