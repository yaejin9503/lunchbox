"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Download, Trash2, TrendingDown, Recycle } from "lucide-react";
import { wasteByMeal, wasteTrend } from "@/lib/mock-company";
import {
  PeriodFilter,
  type Period,
} from "@/components/company/period-filter";
import { CompanyShell } from "@/components/company/company-shell";
import { Button } from "@/components/ui/button";
import { KpiCard } from "@/components/shared/kpi-card";

export default function CompanyWastePage() {
  const [period, setPeriod] = useState<Period>("month");
  const trend = wasteTrend[period];

  const stats = useMemo(() => {
    const oursAvg =
      trend.reduce((s, p) => s + p.ours, 0) / Math.max(trend.length, 1);
    const industryAvg =
      trend.reduce((s, p) => s + p.industry, 0) / Math.max(trend.length, 1);
    const last = trend[trend.length - 1]?.ours ?? 0;
    const first = trend[0]?.ours ?? 0;
    return {
      oursAvg: oursAvg.toFixed(1),
      industryAvg: industryAvg.toFixed(1),
      delta: (last - first).toFixed(1),
      gap: (industryAvg - oursAvg).toFixed(1),
    };
  }, [trend]);

  const isGoodGap = Number(stats.gap) > 0; // ours below industry → good

  return (
    <CompanyShell>
          <div className="flex items-start justify-between gap-3 mb-6 flex-wrap">
            <div>
              <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
                잔반 현황 리포트
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                우리 회사 잔반율 추이와 업체 평균 비교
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
              icon={Trash2}
              label="우리 회사 평균"
              value={`${stats.oursAvg}%`}
              hint="기간 평균 잔반율"
              accent="text-foreground"
            />
            <KpiCard
              icon={Recycle}
              label="업체 평균"
              value={`${stats.industryAvg}%`}
              hint="같은 업체 평균"
              accent="text-muted-foreground"
            />
            <KpiCard
              icon={TrendingDown}
              label="업체 대비"
              value={`${isGoodGap ? "↓" : "↑"} ${Math.abs(Number(stats.gap))}%p`}
              hint={isGoodGap ? "업체 평균보다 낮음" : "업체 평균보다 높음"}
              accent={isGoodGap ? "text-emerald-600" : "text-red-600"}
            />
            <KpiCard
              icon={TrendingDown}
              label="추세"
              value={`${Number(stats.delta) <= 0 ? "↓" : "↑"} ${Math.abs(Number(stats.delta))}%p`}
              hint="시작 대비 변화"
              accent={Number(stats.delta) <= 0 ? "text-emerald-600" : "text-red-600"}
            />
          </div>

          {/* Trend chart */}
          <div className="rounded-2xl border border-border bg-card p-5 mb-5">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-foreground">
                잔반율 추이
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                우리 회사 (주황) vs 업체 평균 (회색)
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trend}>
                <CartesianGrid stroke="#f1f5f9" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  unit="%"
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
                  formatter={(v) => `${v}%`}
                />
                <Legend
                  wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                  iconType="circle"
                />
                <Line
                  type="monotone"
                  name="우리 회사"
                  dataKey="ours"
                  stroke="#f97316"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#f97316" }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  name="업체 평균"
                  dataKey="industry"
                  stroke="#94a3b8"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={{ r: 3, fill: "#94a3b8" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* By-meal bar */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-foreground">
                메뉴별 잔반율
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                낮을수록 좋아요 · 8% 미만 양호, 15% 초과 주의
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={wasteByMeal} layout="vertical">
                <CartesianGrid stroke="#f1f5f9" horizontal={false} />
                <XAxis
                  type="number"
                  unit="%"
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="meal"
                  tick={{ fontSize: 12, fill: "#334155" }}
                  axisLine={false}
                  tickLine={false}
                  width={84}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #e2e8f0",
                    fontSize: 12,
                  }}
                  formatter={(v) => `${v}%`}
                />
                <Bar dataKey="waste" radius={[0, 8, 8, 0]} fill="#f97316" />
              </BarChart>
            </ResponsiveContainer>
          </div>
    </CompanyShell>
  );
}

