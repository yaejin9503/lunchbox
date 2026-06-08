"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Star,
  Trash2,
  Users,
  User,
  UtensilsCrossed,
  Building2,
} from "lucide-react";

type NavItem = {
  id: string;
  label: string;
  icon: typeof Home;
  href: string;
};

const navItems: NavItem[] = [
  { id: "home", label: "홈", icon: Home, href: "/company" },
  { id: "menu", label: "식단", icon: UtensilsCrossed, href: "/company/menu" },
  {
    id: "satisfaction",
    label: "만족도",
    icon: Star,
    href: "/company/satisfaction",
  },
  { id: "waste", label: "잔반", icon: Trash2, href: "/company/waste" },
  { id: "staff", label: "직원", icon: Users, href: "/company/staff" },
  { id: "caterer", label: "업체", icon: Building2, href: "/company/caterer" },
  { id: "my", label: "MY", icon: User, href: "/company/my" },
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

interface CompanySidebarProps {
  /** Optional override. Otherwise auto-detected from current pathname. */
  activeItem?: string;
}

export function CompanySidebar({ activeItem }: CompanySidebarProps) {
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
                  ? "bg-blue-100 text-blue-700"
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

export function CompanyMobileNav({ activeItem }: CompanySidebarProps) {
  const pathname = usePathname();
  const active = activeItem ?? detectActive(pathname);

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors ${
                isActive
                  ? "text-blue-700"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              <span
                className={`text-[10px] ${
                  isActive ? "font-semibold" : "font-medium"
                }`}
              >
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
