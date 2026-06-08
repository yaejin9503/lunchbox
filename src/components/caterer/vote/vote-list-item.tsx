import Link from "next/link";
import { Building2, Users, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  STATUS_LABEL,
  STATUS_STYLE,
  formatRemainingTime,
  formatStartIn,
  formatRange,
  getCompanyNames,
  participationRate,
  totalVotes,
  type Vote,
} from "@/lib/mock-vote";

interface VoteListItemProps {
  vote: Vote;
}

export function VoteListItem({ vote }: VoteListItemProps) {
  const companyNames = getCompanyNames(vote.targetCompanyIds);
  const companyDisplay =
    companyNames.length <= 2
      ? companyNames.join(", ")
      : `${companyNames.slice(0, 2).join(", ")} 외 ${companyNames.length - 2}곳`;

  const timeInfo =
    vote.status === "active"
      ? formatRemainingTime(vote.endAt)
      : vote.status === "scheduled"
      ? formatStartIn(vote.startAt)
      : formatRange(vote.startAt, vote.endAt);

  const total = totalVotes(vote);
  const rate = participationRate(vote);

  return (
    <Link
      href={`/caterer/vote/${vote.id}`}
      className="block p-4 lg:p-5 bg-card border border-border rounded-2xl hover:border-primary/40 hover:shadow-sm transition-all"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="flex-1 font-semibold text-foreground line-clamp-2 leading-snug">
          {vote.title}
        </h3>
        <span
          className={cn(
            "shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium",
            STATUS_STYLE[vote.status],
          )}
        >
          {STATUS_LABEL[vote.status]}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground mb-3">
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {timeInfo}
        </span>
        <span className="inline-flex items-center gap-1">
          <Building2 className="h-3.5 w-3.5" />
          {companyDisplay || "대상 없음"}
        </span>
        <span className="inline-flex items-center gap-1">
          <Users className="h-3.5 w-3.5" />
          {total}/{vote.totalEligible}명 ({rate}%)
        </span>
      </div>

      {vote.status !== "scheduled" && total > 0 && (
        <div className="space-y-1.5">
          {vote.options.slice(0, 2).map((opt) => {
            const pct = total > 0 ? Math.round((opt.votes / total) * 100) : 0;
            return (
              <div key={opt.id}>
                <div className="flex items-center justify-between text-xs mb-0.5">
                  <span className="text-foreground line-clamp-1">{opt.label}</span>
                  <span className="text-muted-foreground tabular-nums">{pct}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary/70 rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
          {vote.options.length > 2 && (
            <p className="text-[11px] text-muted-foreground pt-0.5">
              외 {vote.options.length - 2}개 옵션
            </p>
          )}
        </div>
      )}
    </Link>
  );
}
