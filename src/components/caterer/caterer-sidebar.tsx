"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  UtensilsCrossed,
  Vote,
  Trash2,
  Star,
  Building2,
  User,
} from "lucide-react";

type NavItem = {
  id: string;
  label: string;
  icon: typeof Home;
  href: string;
};

const navItems: NavItem[] = [
  { id: "home", label: "홈", icon: Home, href: "/caterer" },
  { id: "menu", label: "식단관리", icon: UtensilsCrossed, href: "/caterer/menu" },
  { id: "vote", label: "투표", icon: Vote, href: "/caterer/vote" },
  { id: "waste", label: "잔반", icon: Trash2, href: "/caterer/waste" },
  { id: "satisfaction", label: "만족도", icon: Star, href: "/caterer/satisfaction" },
  { id: "contracts", label: "계약사", icon: Building2, href: "/caterer/contracts" },
  { id: "my", label: "MY", icon: User, href: "/caterer/my" },
];

function detectActive(pathname: string): string | undefined {
  const sorted = [...navItems].sort((a, b) => b.href.length - a.href.length);
  for (const item of sorted) {
    if (pathname === item.href || pathname.startsWith(item.href + "/")) {
      return item.id;
    }
  }
  return undefined;
}

interface CatererSidebarProps {
  /** Optional override. Otherwise auto-detected from current pathname. */
  activeItem?: string;
}

export function CatererSidebar({ activeItem }: CatererSidebarProps) {
  const pathname = usePathname();
  const active = activeItem ?? detectActive(pathname);

  return (
    <aside className="hidden lg:flex flex-col w-16 bg-card border-r border-border py-4">
      <nav className="flex flex-col items-center gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors w-14 ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
              title={item.label}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

// Mobile bottom navigation
export function CatererMobileNav({ activeItem }: CatererSidebarProps) {
  const pathname = usePathname();
  const active = activeItem ?? detectActive(pathname);
  const mobileItems = navItems.slice(0, 5); // Show first 5 items on mobile

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border">
      <div className="flex items-center justify-around px-2 py-2">
        {mobileItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] ${isActive ? "font-semibold" : "font-medium"}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="h-safe-area-inset-bottom bg-card" />
    </nav>
  );
}
