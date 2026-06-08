"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Plus, Search, Users, Ticket, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatDate,
  formatRelative,
  INVITE_STATUS_LABEL,
  INVITE_STATUS_STYLE,
  mockEmployees,
  mockInviteCodes,
  type Employee,
  type InviteCode,
  type InviteStatus,
} from "@/lib/mock-staff";
import { CompanyShell } from "@/components/company/company-shell";
import { IssueCodesDialog } from "@/components/company/staff/issue-codes-dialog";
import { Input } from "@/components/ui/input";
import { KpiCard } from "@/components/shared/kpi-card";
import { TabBar } from "@/components/shared/tab-bar";

type Tab = "employees" | "codes";

export default function CompanyStaffPage() {
  const [tab, setTab] = useState<Tab>("employees");
  const [search, setSearch] = useState("");
  const [issueOpen, setIssueOpen] = useState(false);
  const [codes, setCodes] = useState<InviteCode[]>(mockInviteCodes);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const stats = useMemo(() => {
    const activeEmployees = mockEmployees.filter((e) => e.isActive).length;
    const available = codes.filter((c) => c.status === "available").length;
    const expired = codes.filter((c) => c.status === "expired").length;
    return {
      totalEmployees: mockEmployees.length,
      activeEmployees,
      available,
      expired,
    };
  }, [codes]);

  const filteredEmployees = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return mockEmployees;
    return mockEmployees.filter(
      (e) =>
        e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q),
    );
  }, [search]);

  const handleIssued = (newCodes: string[]) => {
    const now = new Date().toISOString();
    const expires = new Date(Date.now() + 14 * 86_400_000).toISOString();
    setCodes((prev) => [
      ...newCodes.map((c, i) => ({
        id: `new-${Date.now()}-${i}`,
        code: c,
        status: "available" as InviteStatus,
        createdAt: now,
        expiresAt: expires,
      })),
      ...prev,
    ]);
  };

  const handleRevoke = (id: string) => {
    setCodes((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "expired" } : c)),
    );
  };

  const handleCopy = async (code: string, id: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  return (
    <CompanyShell>
          <div className="flex items-start justify-between gap-3 mb-6 flex-wrap">
            <div>
              <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
                직원 관리
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                가입 직원 목록과 초대 코드를 관리하세요
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIssueOpen(true)}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              <Plus className="h-4 w-4" />
              초대 코드 발급
            </button>
          </div>

          {/* KPI */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            <KpiCard
              icon={Users}
              label="총 직원"
              value={`${stats.totalEmployees}명`}
              hint={`활성 ${stats.activeEmployees}명`}
              accent="text-foreground"
            />
            <KpiCard
              icon={Users}
              label="활동률"
              value={`${Math.round((stats.activeEmployees / Math.max(stats.totalEmployees, 1)) * 100)}%`}
              hint="최근 7일 기준"
              accent="text-blue-600"
            />
            <KpiCard
              icon={Ticket}
              label="사용 가능 코드"
              value={`${stats.available}개`}
              hint="만료되지 않음"
              accent="text-emerald-600"
            />
            <KpiCard
              icon={Clock}
              label="만료 코드"
              value={`${stats.expired}개`}
              hint="만료 또는 회수"
              accent="text-muted-foreground"
            />
          </div>

          <TabBar
            tabs={[
              { key: "employees", label: "직원 목록", count: mockEmployees.length },
              { key: "codes", label: "초대 코드", count: codes.length },
            ]}
            value={tab}
            onChange={(k) => setTab(k as Tab)}
            variant="segmented"
            className="mb-4 max-w-sm"
          />

          {tab === "employees" ? (
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="p-3 border-b border-border">
                <div className="relative max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="이름 또는 이메일 검색"
                    className="h-10 pl-9 text-sm"
                  />
                </div>
              </div>

              {filteredEmployees.length === 0 ? (
                <div className="py-16 text-center text-sm text-muted-foreground">
                  검색 결과가 없습니다
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {filteredEmployees.map((e) => (
                    <EmployeeRow key={e.id} employee={e} />
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              {codes.length === 0 ? (
                <div className="py-16 text-center text-sm text-muted-foreground">
                  발급된 코드가 없습니다
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {codes.map((c) => (
                    <InviteCodeRow
                      key={c.id}
                      code={c}
                      copied={copiedId === c.id}
                      onCopy={() => handleCopy(c.code, c.id)}
                      onRevoke={() => handleRevoke(c.id)}
                    />
                  ))}
                </ul>
              )}
            </div>
          )}

      <IssueCodesDialog
        open={issueOpen}
        onOpenChange={setIssueOpen}
        onIssued={handleIssued}
      />
    </CompanyShell>
  );
}


function EmployeeRow({ employee }: { employee: Employee }) {
  return (
    <li className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40 transition-colors">
      <div className="h-9 w-9 flex-shrink-0 rounded-full bg-blue-100 flex items-center justify-center text-sm font-semibold text-blue-700">
        {employee.name.slice(0, 1)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-foreground truncate">
            {employee.name}
          </p>
          {!employee.isActive && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground">
              비활성
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground truncate">
          {employee.email}
        </p>
      </div>
      <div className="hidden sm:block text-right">
        <p className="text-xs text-muted-foreground">
          가입 {formatDate(employee.joinedAt)}
        </p>
        <p className="text-xs text-muted-foreground">
          최근 활동 {formatRelative(employee.lastActiveAt)}
        </p>
      </div>
    </li>
  );
}

interface InviteCodeRowProps {
  code: InviteCode;
  copied: boolean;
  onCopy: () => void;
  onRevoke: () => void;
}

function InviteCodeRow({ code, copied, onCopy, onRevoke }: InviteCodeRowProps) {
  return (
    <li className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40 transition-colors">
      <span className="font-mono text-sm font-medium text-foreground flex-shrink-0">
        {code.code}
      </span>
      <span
        className={cn(
          "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium flex-shrink-0",
          INVITE_STATUS_STYLE[code.status],
        )}
      >
        {INVITE_STATUS_LABEL[code.status]}
      </span>
      <div className="flex-1 min-w-0 hidden sm:block">
        {code.status === "used" ? (
          <p className="text-xs text-muted-foreground truncate">
            {code.usedBy}님 사용 ({formatDate(code.usedAt!)})
          </p>
        ) : code.status === "available" ? (
          <p className="text-xs text-muted-foreground truncate">
            {formatDate(code.expiresAt)} 만료
          </p>
        ) : (
          <p className="text-xs text-muted-foreground truncate">
            {formatDate(code.expiresAt)} 만료됨
          </p>
        )}
      </div>
      {code.status === "available" && (
        <>
          <button
            type="button"
            onClick={onCopy}
            className="p-1.5 rounded-md text-muted-foreground hover:bg-card hover:text-foreground transition-colors"
            aria-label="코드 복사"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={onRevoke}
            className="text-xs text-muted-foreground hover:text-destructive transition-colors px-2"
          >
            회수
          </button>
        </>
      )}
    </li>
  );
}

