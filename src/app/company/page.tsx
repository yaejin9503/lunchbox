"use client";

import Link from "next/link";
import {
  BarChart3,
  ChevronRight,
  Clock,
  Recycle,
  Star,
  UserPlus,
  Users,
  Vote,
} from "lucide-react";
import {
  dashboardActiveVotes,
  dashboardKpi,
  dashboardWeekMeals,
  formatRemainingHours,
} from "@/lib/mock-company-dashboard";
import { comments } from "@/lib/mock-company";
import { CompanyShell } from "@/components/company/company-shell";
import { KpiCard } from "@/components/shared/kpi-card";

export default function CompanyDashboardPage() {
  const k = dashboardKpi;
  const activityRate = Math.round((k.activeEmployees / k.totalEmployees) * 100);

  return (
    <CompanyShell>
          {/* Greeting */}
          <div className="mb-6">
            <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
              안녕하세요, 관리자님 👋
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              이번 주 우리 회사 식당 현황입니다
            </p>
          </div>

          {/* KPI cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            <KpiCard
              icon={Star}
              label="평균 만족도"
              value={`⭐ ${k.satisfactionAvg.toFixed(1)}`}
              delta={k.satisfactionDelta}
              deltaUnit="점"
              accent="text-amber-600"
            />
            <KpiCard
              icon={Recycle}
              label="평균 잔반율"
              value={`${k.wasteRate}%`}
              delta={k.wasteDelta}
              deltaUnit="%p"
              invertDelta
              accent="text-emerald-600"
            />
            <KpiCard
              icon={Vote}
              label="투표 참여율"
              value={`${k.voteParticipation}%`}
              hint="이번 주 평균"
              accent="text-blue-600"
            />
            <KpiCard
              icon={Users}
              label="활동 직원"
              value={`${k.activeEmployees}명`}
              hint={`${activityRate}% / ${k.totalEmployees}명 중`}
              accent="text-foreground"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {/* Left: 2-col span */}
            <div className="lg:col-span-2 space-y-3">
              {/* Active votes */}
              <Section
                title="진행 중 투표"
                action={
                  <Link
                    href="/vote"
                    className="text-xs text-primary hover:underline"
                  >
                    전체 보기
                  </Link>
                }
              >
                {dashboardActiveVotes.length === 0 ? (
                  <p className="py-6 text-center text-sm text-muted-foreground">
                    진행 중인 투표가 없어요
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {dashboardActiveVotes.map((v) => (
                      <li key={v.id}>
                        <Link
                          href="/vote"
                          className="block p-3 rounded-xl border border-border hover:border-primary/30 hover:bg-muted/30 transition-all"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm font-medium text-foreground line-clamp-2">
                              {v.title}
                            </p>
                            <span className="shrink-0 inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                              <Clock className="h-3 w-3" />
                              {formatRemainingHours(v.endAt)}
                            </span>
                          </div>
                          <div className="mt-2 flex items-center gap-4 text-xs">
                            <span className="text-muted-foreground">
                              우리 회사 참여율{" "}
                              <span className="font-medium text-foreground">
                                {v.myParticipationPct}%
                              </span>
                            </span>
                            <span className="text-muted-foreground">
                              전체{" "}
                              <span className="font-medium text-foreground">
                                {v.totalParticipationPct}%
                              </span>
                            </span>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </Section>

              {/* Week meal preview */}
              <Section
                title="이번 주 식단"
                action={
                  <Link
                    href="/company/menu"
                    className="text-xs text-primary hover:underline"
                  >
                    전체 보기
                  </Link>
                }
              >
                <div className="grid grid-cols-5 gap-2">
                  {dashboardWeekMeals.map((m) => (
                    <Link
                      key={m.date}
                      href="/company/menu"
                      className={
                        m.isToday
                          ? "p-2 rounded-xl border border-primary bg-primary/5 hover:bg-primary/10 transition-colors"
                          : "p-2 rounded-xl border border-border bg-card hover:bg-muted/40 transition-colors"
                      }
                    >
                      <p
                        className={
                          m.isToday
                            ? "text-xs font-semibold text-primary"
                            : "text-xs font-medium text-muted-foreground"
                        }
                      >
                        {m.dayLabel}
                      </p>
                      <p className="text-sm font-medium text-foreground mt-1 truncate">
                        🍱
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-0.5 truncate">
                        {m.lunch ?? "-"}
                      </p>
                      {m.dinner ? (
                        <p className="text-[10px] text-muted-foreground truncate">
                          {m.dinner}
                        </p>
                      ) : (
                        <p className="text-[10px] text-muted-foreground/50 truncate">
                          -
                        </p>
                      )}
                    </Link>
                  ))}
                </div>
              </Section>

              {/* Quick actions */}
              <Section title="빠른 액션">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <ActionCard
                    href="/company/satisfaction"
                    icon={BarChart3}
                    title="만족도 리포트"
                    color="text-amber-600"
                    bg="bg-amber-50"
                  />
                  <ActionCard
                    href="/company/waste"
                    icon={Recycle}
                    title="잔반 리포트"
                    color="text-emerald-600"
                    bg="bg-emerald-50"
                  />
                  <ActionCard
                    href="/company/staff"
                    icon={UserPlus}
                    title="직원 초대"
                    color="text-blue-600"
                    bg="bg-blue-50"
                  />
                </div>
              </Section>
            </div>

            {/* Right: Recent comments */}
            <div className="space-y-3">
              <Section
                title="최근 직원 코멘트"
                action={
                  <Link
                    href="/company/satisfaction"
                    className="text-xs text-primary hover:underline"
                  >
                    전체 보기
                  </Link>
                }
              >
                <ul className="divide-y divide-border">
                  {comments.slice(0, 5).map((c) => (
                    <li key={c.id} className="py-3">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs text-muted-foreground truncate">
                          {c.meal} · {c.date}
                        </p>
                        <span className="text-xs font-medium text-amber-600 tabular-nums flex-shrink-0 ml-2">
                          ⭐ {c.rating}
                        </span>
                      </div>
                      <p className="text-sm text-foreground line-clamp-2">
                        {c.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </Section>
            </div>
          </div>
    </CompanyShell>
  );
}


interface SectionProps {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

function Section({ title, action, children }: SectionProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

interface ActionCardProps {
  href: string;
  icon: typeof Star;
  title: string;
  color: string;
  bg: string;
}

function ActionCard({ href, icon: Icon, title, color, bg }: ActionCardProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/30 hover:shadow-sm transition-all"
    >
      <div className={`h-10 w-10 rounded-full ${bg} flex items-center justify-center`}>
        <Icon className={`h-5 w-5 ${color}`} />
      </div>
      <span className="flex-1 text-sm font-medium text-foreground">
        {title}
      </span>
      <ChevronRight className="h-4 w-4 text-muted-foreground" />
    </Link>
  );
}
