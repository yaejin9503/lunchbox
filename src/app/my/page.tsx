"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  ChevronRight,
  HelpCircle,
  KeyRound,
  LogOut,
  Mail,
  Pencil,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { BottomTabs } from "@/components/home/bottom-tabs";

// Mock user
const mockUser = {
  name: "김예진",
  email: "yejin.kim@abctech.com",
  role: "직원",
  company: "ABC테크",
  joinedAt: "2026-03-12",
};

interface NotificationPref {
  newMeal: boolean;
  voteStart: boolean;
  voteDeadline: boolean;
  rateReminder: boolean;
  comment: boolean;
}

export default function MyPage() {
  const router = useRouter();
  const [prefs, setPrefs] = useState<NotificationPref>({
    newMeal: true,
    voteStart: true,
    voteDeadline: true,
    rateReminder: false,
    comment: true,
  });
  const [signingOut, setSigningOut] = useState(false);

  const togglePref = (key: keyof NotificationPref) =>
    setPrefs((p) => ({ ...p, [key]: !p[key] }));

  const handleSignOut = async () => {
    if (!confirm("로그아웃하시겠어요?")) return;
    setSigningOut(true);
    // TODO: Replace with Supabase Auth signOut
    await new Promise((r) => setTimeout(r, 300));
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-background max-w-[480px] mx-auto pb-20">
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center h-14 px-4">
          <h1 className="text-base font-semibold">MY</h1>
        </div>
      </header>

      <main>
        {/* Profile card */}
        <section className="px-4 py-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center text-xl font-semibold text-blue-700">
              {mockUser.name.slice(0, 1)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-semibold text-foreground">
                {mockUser.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {mockUser.company} · {mockUser.role}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                <Mail className="inline h-3 w-3 mr-1 align-text-bottom" />
                {mockUser.email}
              </p>
            </div>
            <button
              type="button"
              className="p-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              aria-label="프로필 수정"
            >
              <Pencil className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* History */}
        <Section title="활동 기록">
          <Row href="/my/votes" label="내 투표 내역" icon={Vote} />
          <Row href="/my/ratings" label="내 만족도 평가" icon={Star} />
        </Section>

        {/* Notifications */}
        <Section title="알림 설정">
          <ToggleRow
            label="새 식단 등록"
            description="새로운 주간 식단이 올라올 때"
            checked={prefs.newMeal}
            onChange={() => togglePref("newMeal")}
          />
          <ToggleRow
            label="투표 시작"
            description="새로운 투표가 시작될 때"
            checked={prefs.voteStart}
            onChange={() => togglePref("voteStart")}
          />
          <ToggleRow
            label="투표 마감 임박"
            description="투표 마감 1시간 전 미참여 시"
            checked={prefs.voteDeadline}
            onChange={() => togglePref("voteDeadline")}
          />
          <ToggleRow
            label="만족도 평가 알림"
            description="끼니 종료 후 평가 요청"
            checked={prefs.rateReminder}
            onChange={() => togglePref("rateReminder")}
          />
          <ToggleRow
            label="게시판 활동"
            description="내 글에 새 댓글이 달릴 때"
            checked={prefs.comment}
            onChange={() => togglePref("comment")}
          />
        </Section>

        {/* Account */}
        <Section title="계정">
          <Row href="/my/password" label="비밀번호 변경" icon={KeyRound} />
          <Row href="/my/notifications" label="앱 푸시 알림" icon={Bell} />
          <Row href="/my/privacy" label="개인정보 처리방침" icon={Shield} />
          <Row href="/my/support" label="문의하기" icon={HelpCircle} />
        </Section>

        <div className="px-4 py-5">
          <Button
            onClick={handleSignOut}
            disabled={signingOut}
            variant="outline"
            size="lg"
            className="w-full h-12 rounded-full text-base font-semibold border-border text-muted-foreground hover:bg-destructive/5 hover:text-destructive hover:border-destructive/30"
          >
            <LogOut className="h-4 w-4 mr-1.5" />
            {signingOut ? "로그아웃 중..." : "로그아웃"}
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            가입일 {new Date(mockUser.joinedAt).toLocaleDateString("ko-KR")}
          </p>
        </div>
      </main>

      <BottomTabs />
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-2 border-b border-border">
      <h2 className="px-4 pt-3 pb-1 text-xs font-medium text-muted-foreground uppercase tracking-wide">
        {title}
      </h2>
      <ul className="divide-y divide-border">{children}</ul>
    </section>
  );
}

interface RowProps {
  href: string;
  label: string;
  icon: typeof KeyRound;
}

function Row({ href, label, icon: Icon }: RowProps) {
  return (
    <li>
      <Link
        href={href}
        className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40 active:bg-muted/60 transition-colors"
      >
        <Icon className="h-4 w-4 text-muted-foreground" />
        <span className="flex-1 text-sm text-foreground">{label}</span>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </Link>
    </li>
  );
}

interface ToggleRowProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}

function ToggleRow({ label, description, checked, onChange }: ToggleRowProps) {
  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={cn(
          "relative inline-flex h-6 w-11 items-center rounded-full p-0.5 transition-colors flex-shrink-0",
          checked ? "bg-primary" : "bg-muted",
        )}
      >
        <span
          className={cn(
            "inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
            checked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </button>
    </li>
  );
}

// Need to import Vote and Star icons separately for use in Row
import { Vote, Star } from "lucide-react";
