"use client";

import {
  Calendar,
  Clock,
  Mail,
  MessageSquare,
  Phone,
  Recycle,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatDayLeft,
  mockCatererInfo,
} from "@/lib/mock-company-dashboard";
import { CompanyShell } from "@/components/company/company-shell";
import { Button } from "@/components/ui/button";

export default function CompanyCatererPage() {
  const info = mockCatererInfo;
  const dayLeft = formatDayLeft(info.contractEnd);

  const satisfactionBetter =
    info.ourPerformance.satisfactionAvg > info.ourPerformance.industrySatisfactionAvg;
  const wasteBetter =
    info.ourPerformance.wasteRate < info.ourPerformance.industryWasteRate;

  return (
    <CompanyShell mainClassName="max-w-3xl">
          <div className="mb-6">
            <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
              급식업체 정보
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              계약 중인 급식업체 현황
            </p>
          </div>

          {/* Hero */}
          <div className="rounded-2xl border border-border bg-card p-6 mb-4">
            <div className="flex items-start gap-4 mb-4">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl flex-shrink-0">
                {info.logo}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl font-semibold text-foreground">
                  {info.name}
                </h2>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  {info.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div className="min-w-0">
                  <p className="text-[11px] text-muted-foreground">계약 기간</p>
                  <p className="text-sm font-medium text-foreground">
                    {info.contractStart.slice(2)} ~ {info.contractEnd.slice(2)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-[11px] text-muted-foreground">남은 기간</p>
                  <p className="text-sm font-medium text-foreground">{dayLeft}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Performance comparison */}
          <Section title="우리 회사 vs 업체 평균" icon={Star}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ComparisonCard
                label="평균 만족도"
                ours={info.ourPerformance.satisfactionAvg}
                industry={info.ourPerformance.industrySatisfactionAvg}
                unit=""
                prefix="⭐ "
                isBetter={satisfactionBetter}
              />
              <ComparisonCard
                label="평균 잔반율"
                ours={info.ourPerformance.wasteRate}
                industry={info.ourPerformance.industryWasteRate}
                unit="%"
                isBetter={wasteBetter}
                invertedBetter
              />
            </div>
            <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/40 text-xs text-muted-foreground">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              운영 끼니: 중식, 석식 ({info.ourPerformance.mealsProvided}끼니/일)
            </div>
          </Section>

          {/* Manager */}
          <Section title="담당자" icon={Mail}>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-base font-semibold text-blue-700">
                {info.manager.name.slice(0, 1)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-foreground">
                  {info.manager.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {info.manager.role}
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <ContactRow icon={Mail} label="이메일" value={info.manager.email} />
              <ContactRow icon={Phone} label="전화" value={info.manager.phone} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button
                render={<a href={`mailto:${info.manager.email}`} />}
                nativeButton={false}
                variant="outline"
                size="lg"
                className="h-10 rounded-full text-sm font-medium"
              >
                <Mail className="h-4 w-4 mr-1.5" />
                이메일
              </Button>
              <Button
                render={<a href={`tel:${info.manager.phone}`} />}
                nativeButton={false}
                size="lg"
                className="h-10 rounded-full text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Phone className="h-4 w-4 mr-1.5" />
                전화
              </Button>
            </div>
          </Section>

          {/* Support */}
          <Section title="고객 지원" icon={MessageSquare}>
            <dl className="divide-y divide-border">
              <SupportRow label="평일" value={info.support.weekday} />
              <SupportRow label="주말" value={info.support.weekend} />
              <SupportRow label="공휴일" value={info.support.holiday} />
              <SupportRow label="응답" value={info.support.response} />
            </dl>
          </Section>
    </CompanyShell>
  );
}

interface SectionProps {
  title: string;
  icon: typeof Star;
  children: React.ReactNode;
}

function Section({ title, icon: Icon, children }: SectionProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 mb-4">
      <h2 className="inline-flex items-center gap-1.5 text-base font-semibold text-foreground mb-3">
        <Icon className="h-4 w-4 text-muted-foreground" />
        {title}
      </h2>
      {children}
    </div>
  );
}

interface ComparisonCardProps {
  label: string;
  ours: number;
  industry: number;
  unit: string;
  prefix?: string;
  isBetter: boolean;
  invertedBetter?: boolean;
}

function ComparisonCard({
  label,
  ours,
  industry,
  unit,
  prefix = "",
  isBetter,
}: ComparisonCardProps) {
  const delta = ours - industry;
  const sign = delta > 0 ? "+" : "";
  return (
    <div className="p-3 rounded-xl bg-muted/40">
      <p className="text-xs text-muted-foreground mb-2">{label}</p>
      <div className="flex items-baseline justify-between gap-2 mb-1">
        <div>
          <p className="text-[10px] text-muted-foreground">우리</p>
          <p className="text-lg font-semibold text-foreground">
            {prefix}
            {ours.toFixed(1)}
            {unit}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-muted-foreground">업체 평균</p>
          <p className="text-base font-medium text-muted-foreground">
            {prefix}
            {industry.toFixed(1)}
            {unit}
          </p>
        </div>
      </div>
      <p
        className={cn(
          "text-xs font-medium",
          isBetter ? "text-emerald-600" : "text-red-600",
        )}
      >
        {isBetter ? "✓ " : "⚠ "}
        업체 평균 대비 {sign}
        {delta.toFixed(1)}
        {unit}
      </p>
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 py-1">
      <Icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
      <p className="text-xs text-muted-foreground w-12 flex-shrink-0">{label}</p>
      <p className="text-sm text-foreground truncate flex-1">{value}</p>
    </div>
  );
}

function SupportRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium text-foreground">{value}</dd>
    </div>
  );
}
