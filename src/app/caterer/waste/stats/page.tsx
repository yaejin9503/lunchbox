"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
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
import {
  ArrowLeft,
  Building2,
  Download,
  Recycle,
  TrendingDown,
  Trash2,
} from "lucide-react";
import {
  catererWasteByCompany,
  catererWasteByMeal,
  catererWasteTrend,
} from "@/lib/mock-caterer";
import {
  PeriodFilter,
  type Period,
} from "@/components/company/period-filter";
import { Button } from "@/components/ui/button";
import { CatererShell } from "@/components/caterer/caterer-shell";
import { KpiCard } from "@/components/shared/kpi-card";
import { ChartCard } from "@/components/shared/chart-card";

export default function CatererWasteStatsPage() {
  const [period, setPeriod] = useState<Period>("month");
  const trend = catererWasteTrend[period];

  const stats = useMemo(() => {
    const avgRate =
      trend.reduce((s, p) => s + p.rate, 0) / Math.max(trend.length, 1);
    const totalAmount = trend.reduce((s, p) => s + p.amount, 0);
    const last = trend[trend.length - 1]?.rate ?? 0;
    const first = trend[0]?.rate ?? 0;
    const exceeded = trend.filter((p) => p.rate > 15).length;
    return {
      avgRate: avgRate.toFixed(1),
      totalAmount,
      delta: (last - first).toFixed(1),
      exceeded,
    };
  }, [trend]);

  const worstMeal = [...catererWasteByMeal].sort((a, b) => b.rate - a.rate)[0];

  return (
    <CatererShell>
          <Link
            href="/caterer/waste"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            잔반 입력
          </Link>

          <div className="flex items-start justify-between gap-3 mb-6 flex-wrap">
            <div>
              <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
                잔반 통계
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                계약사 전체 잔반 현황 분석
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
              icon={Recycle}
              label="평균 잔반율"
              value={`${stats.avgRate}%`}
              hint="기간 평균"
              accent="text-foreground"
            />
            <KpiCard
              icon={Trash2}
              label="총 잔반량"
              value={`${stats.totalAmount.toLocaleString()}kg`}
              hint="기간 합계"
              accent="text-foreground"
            />
            <KpiCard
              icon={TrendingDown}
              label="추세"
              value={`${Number(stats.delta) <= 0 ? "↓" : "↑"} ${Math.abs(Number(stats.delta))}%p`}
              hint="시작 대비"
              accent={Number(stats.delta) <= 0 ? "text-emerald-600" : "text-red-600"}
            />
            <KpiCard
              icon={Building2}
              label="임계치 초과"
              value={`${stats.exceeded}회`}
              hint="15% 초과 시점"
              accent={stats.exceeded > 0 ? "text-red-600" : "text-emerald-600"}
            />
          </div>

          {/* Trend */}
          <ChartCard
            title="잔반율 추이"
            subtitle="8% 미만 양호 · 15% 초과 주의"
            className="mb-5"
          >
            <ResponsiveContainer width="100%" height={280}>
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
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#f97316"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#f97316" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Two-column charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-5">
            <ChartCard
              title="계약사별 잔반율"
              subtitle={`최악: ${
                [...catererWasteByCompany].sort((a, b) => b.rate - a.rate)[0]
                  ?.company ?? "-"
              }`}
            >
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={catererWasteByCompany}>
                  <CartesianGrid stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="company"
                    tick={{ fontSize: 11, fill: "#64748b" }}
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
                  <Bar dataKey="rate" radius={[8, 8, 0, 0]}>
                    {catererWasteByCompany.map((c, i) => {
                      const color =
                        c.rate < 8
                          ? "#10b981"
                          : c.rate <= 15
                          ? "#f97316"
                          : "#ef4444";
                      return <Cell key={i} fill={color} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              title="메뉴별 잔반율"
              subtitle={`주의 메뉴: ${worstMeal.meal} (${worstMeal.rate}%)`}
            >
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={[...catererWasteByMeal].sort((a, b) => b.rate - a.rate)}
                  layout="vertical"
                >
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
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e2e8f0",
                      fontSize: 12,
                    }}
                    formatter={(v) => `${v}%`}
                  />
                  <Bar dataKey="rate" radius={[0, 8, 8, 0]} fill="#f97316" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
    </CatererShell>
  );
}

