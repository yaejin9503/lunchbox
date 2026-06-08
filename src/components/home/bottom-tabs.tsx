"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, UtensilsCrossed, FileText, Bell, User } from "lucide-react";

type TabId = "home" | "menu" | "board" | "notifications" | "my";

interface BottomTabsProps {
  /** Optional override. Otherwise auto-detected from current pathname. */
  activeTab?: TabId;
}

const tabs: { id: TabId; label: string; icon: typeof Home; href: string }[] = [
  { id: "home", label: "홈", icon: Home, href: "/" },
  { id: "menu", label: "식단", icon: UtensilsCrossed, href: "/menu" },
  { id: "board", label: "게시판", icon: FileText, href: "/board" },
  { id: "notifications", label: "알림", icon: Bell, href: "/notifications" },
  { id: "my", label: "MY", icon: User, href: "/my" },
];

function detectActiveTab(pathname: string): TabId | undefined {
  // Longest-prefix match. Exclude the home "/" from prefix match to avoid
  // it shadowing every route.
  const candidates = tabs
    .filter((t) => t.href !== "/")
    .sort((a, b) => b.href.length - a.href.length);
  for (const t of candidates) {
    if (pathname === t.href || pathname.startsWith(t.href + "/")) return t.id;
  }
  return pathname === "/" ? "home" : undefined;
}

export function BottomTabs({ activeTab }: BottomTabsProps) {
  const pathname = usePathname();
  const active = activeTab ?? detectActiveTab(pathname);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] ${isActive ? "font-semibold" : "font-medium"}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
      {/* Safe area padding for PWA */}
      <div className="h-safe-area-inset-bottom bg-card" />
    </nav>
  );
}
