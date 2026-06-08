"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import { Download, Star, TrendingUp, Users } from "lucide-react";
import {
  comments,
  ratingDistribution,
  satisfactionByMeal,
  satisfactionTrend,
} from "@/lib/mock-company";
import {
  PeriodFilter,
  type Period,
} from "@/components/company/period-filter";
import { CompanyShell } from "@/components/company/company-shell";
import { Button } from "@/components/ui/button";
import { KpiCard } from "@/components/shared/kpi-card";
import { ChartCard } from "@/components/shared/chart-card";

export default function CompanySatisfactionPage() {
  const [period, setPeriod] = useState<Period>("month");

  const trend = satisfactionTrend[period];
  const stats = useMemo(() => {
    const totalResponses = trend.reduce((s, p) => s + p.responses, 0);
    const avg =
      trend.reduce((s, p) => s + p.score * p.responses, 0) /
      Math.max(totalResponses, 1);
    const last = trend[trend.length - 1]?.score ?? 0;
    const first = trend[0]?.score ?? 0;
    return {
      avg: avg.toFixed(2),
      totalResponses,
      delta: (last - first).toFixed(1),
      latest: last.toFixed(1),
    };
  }, [trend]);

  const totalRated = ratingDistribution.reduce((s, r) => s + r.count, 0);

  return (
    <CompanyShell>
          <div className="flex items-start justify-between gap-3 mb-6 flex-wrap">
            <div>
              <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
                만족도 리포트
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                우리 회사 직원들의 식단 만족도 현황
              </p>
            </div>
            <div className="flex items-center gap-2">
              <PeriodFilter value={period} onChange={setPeriod} />
              <Button
                variant="outline"
                size="lg"
                className="h-10 rounded-full text-sm font-medium hidden sm:inline-flex"
              >
                <Download className="h-4 w-4 mr-1.5" />
                CSV 내보내기
              </Button>
            </div>
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            <KpiCard
              icon={Star}
              label="평균 만족도"
              value={`⭐ ${stats.avg}`}
              hint={`최근 ${stats.latest}점`}
              accent="text-amber-600"
            />
            <KpiCard
              icon={Users}
              label="응답 수"
              value={`${stats.totalResponses}건`}
              hint={`기간 합계`}
              accent="text-blue-600"
            />
            <KpiCard
              icon={TrendingUp}
              label="추세"
              value={`${Number(stats.delta) >= 0 ? "↑" : "↓"} ${Math.abs(Number(stats.delta))}`}
              hint="시작 대비"
              accent={Number(stats.delta) >= 0 ? "text-emerald-600" : "text-red-600"}
            />
            <KpiCard
              icon={Star}
              label="5점 비율"
              value={`${Math.round(
                ((ratingDistribution[4]?.count ?? 0) / Math.max(totalRated, 1)) *
                  100,
              )}%`}
              hint={`${ratingDistribution[4]?.count ?? 0}건`}
              accent="text-emerald-600"
            />
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-5">
            <ChartCard
              title="만족도 추이"
              subtitle={period === "week" ? "이번 주 일별" : period === "month" ? "이번 달 주차별" : "지난 3개월"}
            >
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={trend}>
                  <CartesianGrid stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 5]}
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e2e8f0",
                      fontSize: 12,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#f97316"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#f97316" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="평점 분포" subtitle={`총 ${totalRated}건`}>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={ratingDistribution}>
                  <CartesianGrid stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="rating"
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e2e8f0",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                    {ratingDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          {/* Meal ranking + Comments */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="text-base font-semibold text-foreground mb-3">
                메뉴별 만족도
              </h2>
              <ul className="divide-y divide-border">
                {satisfactionByMeal
                  .sort((a, b) => b.avg - a.avg)
                  .map((m, i) => (
                    <li key={m.meal + i} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-5 text-xs font-semibold text-muted-foreground tabular-nums">
                          {i + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {m.meal}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {m.date} · 응답 {m.count}건
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-amber-600 tabular-nums">
                        ⭐ {m.avg.toFixed(1)}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-semibold text-foreground">
                  최근 직원 코멘트
                </h2>
                <span className="text-xs text-muted-foreground">익명</span>
              </div>
              <ul className="divide-y divide-border">
                {comments.map((c) => (
                  <li key={c.id} className="py-3">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs text-muted-foreground">
                        {c.meal} · {c.date}
                      </p>
                      <span className="text-xs font-medium text-amber-600 tabular-nums">
                        ⭐ {c.rating}
                      </span>
                    </div>
                    <p className="text-sm text-foreground">{c.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
    </CompanyShell>
  );
}

