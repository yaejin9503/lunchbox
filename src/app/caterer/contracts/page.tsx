"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  Building2,
  Mail,
  Recycle,
  Search,
  Star,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CONTRACT_STATUS_LABEL,
  CONTRACT_STATUS_STYLE,
  daysUntilExpiry,
  formatContractDate,
  mockContracts,
  type Contract,
} from "@/lib/mock-caterer";
import { Input } from "@/components/ui/input";
import { CatererShell } from "@/components/caterer/caterer-shell";
import { KpiCard } from "@/components/shared/kpi-card";
import { EmptyState } from "@/components/shared/empty-state";
import { TabBar } from "@/components/shared/tab-bar";

type FilterKey = "all" | "active" | "expiring-soon" | "expired";

export default function CatererContractsPage() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [search, setSearch] = useState("");

  const counts = useMemo(() => {
    return {
      all: mockContracts.length,
      active: mockContracts.filter((c) => c.status === "active").length,
      "expiring-soon": mockContracts.filter(
        (c) => c.status === "expiring-soon",
      ).length,
      expired: mockContracts.filter((c) => c.status === "expired").length,
    };
  }, []);

  const stats = useMemo(() => {
    const active = mockContracts.filter((c) => c.status !== "expired");
    const totalEmployees = active.reduce((s, c) => s + c.employeeCount, 0);
    const avgRating =
      active.reduce((s, c) => s + c.avgRating, 0) / Math.max(active.length, 1);
    const avgWaste =
      active.reduce((s, c) => s + c.wasteRate, 0) / Math.max(active.length, 1);
    return {
      activeContracts: active.length,
      totalEmployees,
      avgRating: avgRating.toFixed(1),
      avgWaste: avgWaste.toFixed(1),
    };
  }, []);

  const filtered = useMemo(() => {
    let list = mockContracts;
    if (filter !== "all") list = list.filter((c) => c.status === filter);
    const q = search.trim().toLowerCase();
    if (q)
      list = list.filter(
        (c) =>
          c.companyName.toLowerCase().includes(q) ||
          c.manager.toLowerCase().includes(q),
      );
    return list;
  }, [filter, search]);

  return (
    <CatererShell>
          <div className="mb-6">
            <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
              계약사 관리
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              납품 중인 회사와 계약 현황
            </p>
          </div>

          {/* KPI */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            <KpiCard
              icon={Building2}
              label="운영 계약사"
              value={`${stats.activeContracts}곳`}
              hint={`총 ${mockContracts.length}곳 중`}
              accent="text-foreground"
            />
            <KpiCard
              icon={Users}
              label="총 직원"
              value={`${stats.totalEmployees.toLocaleString()}명`}
              hint="활성 계약사 기준"
              accent="text-blue-600"
            />
            <KpiCard
              icon={Star}
              label="평균 만족도"
              value={`⭐ ${stats.avgRating}`}
              hint="활성 계약사 평균"
              accent="text-amber-600"
            />
            <KpiCard
              icon={Recycle}
              label="평균 잔반율"
              value={`${stats.avgWaste}%`}
              hint="활성 계약사 평균"
              accent="text-emerald-600"
            />
          </div>

          {/* Filter tabs + Search */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <TabBar
              tabs={[
                { key: "all", label: "전체", count: counts.all },
                { key: "active", label: "운영 중", count: counts.active },
                { key: "expiring-soon", label: "만료 임박", count: counts["expiring-soon"] },
                { key: "expired", label: "만료", count: counts.expired },
              ]}
              value={filter}
              onChange={(k) => setFilter(k as FilterKey)}
              variant="segmented"
            />
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="회사 또는 담당자 검색"
                className="h-10 pl-9 text-sm"
              />
            </div>
          </div>

          {/* List */}
          {filtered.length === 0 ? (
            <EmptyState emoji="🤝" title="해당하는 계약사가 없어요" />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {filtered.map((c) => (
                <ContractCard key={c.id} contract={c} />
              ))}
            </div>
          )}
    </CatererShell>
  );
}


function ContractCard({ contract: c }: { contract: Contract }) {
  const daysLeft = daysUntilExpiry(c.endDate);
  const showExpiryWarning = c.status === "expiring-soon" || daysLeft < 30;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-sm transition-all">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <h3 className="font-semibold text-foreground truncate mb-1">
            {c.companyName}
          </h3>
          <p className="text-xs text-muted-foreground">
            {c.manager}{" "}
            <Mail className="inline h-3 w-3 mx-0.5 align-text-bottom" />
            <span className="text-muted-foreground/80">{c.managerEmail}</span>
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium",
            CONTRACT_STATUS_STYLE[c.status],
          )}
        >
          {CONTRACT_STATUS_LABEL[c.status]}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        <Mini
          icon={Users}
          label="직원"
          value={c.employeeCount > 0 ? `${c.employeeCount}명` : "-"}
        />
        <Mini
          icon={Star}
          label="만족도"
          value={c.avgRating > 0 ? `⭐ ${c.avgRating.toFixed(1)}` : "-"}
        />
        <Mini
          icon={Recycle}
          label="잔반율"
          value={c.wasteRate > 0 ? `${c.wasteRate.toFixed(1)}%` : "-"}
        />
      </div>

      <div className="pt-3 border-t border-border text-xs text-muted-foreground flex items-center justify-between gap-2">
        <span>
          {formatContractDate(c.startDate)} ~ {formatContractDate(c.endDate)}
        </span>
        {c.status !== "expired" && c.mealCount > 0 && (
          <span className="inline-flex items-center gap-1">
            <UtensilsCrossed className="h-3 w-3" />
            {c.mealCount === 1 ? "1끼니" : `${c.mealCount}끼니`}
          </span>
        )}
      </div>

      {showExpiryWarning && c.status !== "expired" && (
        <div className="mt-3 flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-50 text-amber-700 text-xs">
          <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
          {daysLeft > 0
            ? `${daysLeft}일 후 만료 — 재계약 안내 필요`
            : "계약이 만료되었습니다"}
        </div>
      )}
    </div>
  );
}

interface MiniProps {
  icon: typeof Users;
  label: string;
  value: string;
}

function Mini({ icon: Icon, label, value }: MiniProps) {
  return (
    <div className="p-2 rounded-lg bg-muted/40">
      <div className="flex items-center gap-1 text-[11px] text-muted-foreground mb-0.5">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <p className="text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}

