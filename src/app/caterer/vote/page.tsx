"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import {
  mockVotes,
  STATUS_LABEL,
  type VoteStatus,
} from "@/lib/mock-vote";
import { CatererShell } from "@/components/caterer/caterer-shell";
import { VoteListItem } from "@/components/caterer/vote/vote-list-item";
import { EmptyState } from "@/components/shared/empty-state";
import { TabBar } from "@/components/shared/tab-bar";

const TABS: { key: VoteStatus; label: string }[] = [
  { key: "active", label: STATUS_LABEL.active },
  { key: "scheduled", label: STATUS_LABEL.scheduled },
  { key: "closed", label: STATUS_LABEL.closed },
];

export default function CatererVoteListPage() {
  const [tab, setTab] = useState<VoteStatus>("active");

  const counts = useMemo(() => {
    return {
      active: mockVotes.filter((v) => v.status === "active").length,
      scheduled: mockVotes.filter((v) => v.status === "scheduled").length,
      closed: mockVotes.filter((v) => v.status === "closed").length,
    };
  }, []);

  const votes = useMemo(
    () => mockVotes.filter((v) => v.status === tab),
    [tab],
  );

  return (
    <CatererShell>
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
                투표 관리
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                식단 투표를 생성하고 결과를 확인하세요
              </p>
            </div>
            <Link
              href="/caterer/vote/new"
              className="hidden lg:inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              <Plus className="h-4 w-4" />
              투표 생성
            </Link>
          </div>

          <TabBar
            tabs={TABS.map((t) => ({ ...t, count: counts[t.key] }))}
            value={tab}
            onChange={(k) => setTab(k as VoteStatus)}
            variant="segmented"
            className="mb-5 max-w-md"
          />

          {/* List */}
          {votes.length === 0 ? (
            <EmptyState
              emoji="🗳️"
              title={
                tab === "active"
                  ? "진행 중인 투표가 없어요"
                  : tab === "scheduled"
                  ? "예약된 투표가 없어요"
                  : "마감된 투표가 없어요"
              }
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {votes.map((vote) => (
                <VoteListItem key={vote.id} vote={vote} />
              ))}
            </div>
          )}

      {/* Mobile FAB */}
      <Link
        href="/caterer/vote/new"
        className="lg:hidden fixed bottom-20 right-4 z-20 h-14 px-5 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90 active:scale-95 transition-all font-semibold"
        aria-label="투표 생성"
      >
        <Plus className="h-5 w-5" />
        투표 생성
      </Link>
    </CatererShell>
  );
}
