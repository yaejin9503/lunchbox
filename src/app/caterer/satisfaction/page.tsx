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
} from "recharts";
import {
  AlertTriangle,
  Building2,
  Download,
  MessageSquare,
  Star,
  Users,
} from "lucide-react";
import {
  catererCommentsAll,
  catererSatisfactionByCompany,
  catererSatisfactionByMeal,
  catererSatisfactionTrend,
} from "@/lib/mock-caterer";
import {
  PeriodFilter,
  type Period,
} from "@/components/company/period-filter";
import { Button } from "@/components/ui/button";
import { CatererShell } from "@/components/caterer/caterer-shell";
import { KpiCard } from "@/components/shared/kpi-card";
import { ChartCard } from "@/components/shared/chart-card";

const LOW_THRESHOLD = 4.0;

export default function CatererSatisfactionPage() {
  const [period, setPeriod] = useState<Period>("month");
  const [companyFilter, setCompanyFilter] = useState<string | null>(null);

  const trend = catererSatisfactionTrend[period];

  const stats = useMemo(() => {
    const avg = trend.reduce((s, p) => s + p.score, 0) / Math.max(trend.length, 1);
    const totalResponses = catererSatisfactionByCompany.reduce(
      (s, c) => s + c.responses,
      0,
    );
    const lowMeals = catererSatisfactionByMeal.filter(
      (m) => m.avg < LOW_THRESHOLD,
    ).length;
    return {
      avg: avg.toFixed(2),
      totalResponses,
      lowMeals,
      worstCompany: [...catererSatisfactionByCompany].sort(
        (a, b) => a.avg - b.avg,
      )[0],
    };
  }, [trend]);

  const filteredComments = useMemo(
    () =>
      companyFilter
        ? catererCommentsAll.filter((c) => c.company === companyFilter)
        : catererCommentsAll,
    [companyFilter],
  );

  return (
    <CatererShell>
          <div className="flex items-start justify-between gap-3 mb-6 flex-wrap">
            <div>
              <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
                만족도 모니터링
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                계약사·메뉴별 만족도와 직원 의견을 확인하세요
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

          {/* KPI */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            <KpiCard
              icon={Star}
              label="전체 평균"
              value={`⭐ ${stats.avg}`}
              hint="기간 평균 만족도"
              accent="text-amber-600"
            />
            <KpiCard
              icon={Users}
              label="응답 수"
              value={`${stats.totalResponses.toLocaleString()}건`}
              hint="기간 합계"
              accent="text-blue-600"
            />
            <KpiCard
              icon={AlertTriangle}
              label={`임계치 미달 (< ${LOW_THRESHOLD})`}
              value={`${stats.lowMeals}건`}
              hint="개선 필요 메뉴"
              accent={stats.lowMeals > 0 ? "text-red-600" : "text-emerald-600"}
            />
            <KpiCard
              icon={Building2}
              label="최저 계약사"
              value={`${stats.worstCompany?.company ?? "-"}`}
              hint={`⭐ ${stats.worstCompany?.avg.toFixed(1)}`}
              accent="text-foreground"
            />
          </div>

          {/* Trend + Company comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-5">
            <ChartCard title="만족도 추이" subtitle="기간별 평균">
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

            <ChartCard
              title="계약사별 만족도"
              subtitle="높은 순 정렬"
            >
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={[...catererSatisfactionByCompany].sort(
                    (a, b) => b.avg - a.avg,
                  )}
                  layout="vertical"
                >
                  <CartesianGrid stroke="#f1f5f9" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 5]}
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="company"
                    tick={{ fontSize: 12, fill: "#334155" }}
                    axisLine={false}
                    tickLine={false}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e2e8f0",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="avg" radius={[0, 8, 8, 0]} fill="#f97316" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          {/* By-meal + Comments */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="text-base font-semibold text-foreground mb-3">
                메뉴별 만족도 랭킹
              </h2>
              <ul className="divide-y divide-border">
                {[...catererSatisfactionByMeal]
                  .sort((a, b) => b.avg - a.avg)
                  .map((m, i) => (
                    <li
                      key={m.meal + i}
                      className="py-2.5 flex items-center justify-between gap-3"
                    >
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
                      <span
                        className={`text-sm font-semibold tabular-nums ${
                          m.avg < LOW_THRESHOLD
                            ? "text-red-600"
                            : "text-amber-600"
                        }`}
                      >
                        ⭐ {m.avg.toFixed(1)}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="inline-flex items-center gap-1.5 text-base font-semibold text-foreground">
                  <MessageSquare className="h-4 w-4" />
                  직원 코멘트
                </h2>
              </div>

              {/* Company filter pills */}
              <div className="flex flex-wrap items-center gap-1.5 mb-3">
                <FilterChip
                  label="전체"
                  active={!companyFilter}
                  onClick={() => setCompanyFilter(null)}
                />
                {catererSatisfactionByCompany.map((c) => (
                  <FilterChip
                    key={c.company}
                    label={c.company}
                    active={companyFilter === c.company}
                    onClick={() => setCompanyFilter(c.company)}
                  />
                ))}
              </div>

              {filteredComments.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  코멘트가 없습니다
                </p>
              ) : (
                <ul className="divide-y divide-border">
                  {filteredComments.map((c) => (
                    <li key={c.id} className="py-3">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs text-muted-foreground">
                          <span className="font-medium text-foreground">
                            {c.company}
                          </span>{" "}
                          · {c.meal} · {c.date}
                        </p>
                        <span className="text-xs font-medium text-amber-600 tabular-nums">
                          ⭐ {c.rating}
                        </span>
                      </div>
                      <p className="text-sm text-foreground">{c.body}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
    </CatererShell>
  );
}


interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function FilterChip({ label, active, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        active
          ? "px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary"
          : "px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground hover:bg-muted/80"
      }
    >
      {label}
    </button>
  );
}
