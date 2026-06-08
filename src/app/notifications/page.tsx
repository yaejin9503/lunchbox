"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatRelativeShort,
  groupByDate,
  mockNotifications,
  TYPE_ICON,
  type AppNotification,
} from "@/lib/mock-notifications";
import { BottomTabs } from "@/components/home/bottom-tabs";
import { EmptyState } from "@/components/shared/empty-state";
import { MobilePageHeader } from "@/components/shared/mobile-page-header";
import { TabBar } from "@/components/shared/tab-bar";

type Filter = "all" | "unread";

export default function NotificationsPage() {
  const [items, setItems] = useState<AppNotification[]>(mockNotifications);
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(
    () => (filter === "unread" ? items.filter((n) => !n.read) : items),
    [items, filter],
  );

  const grouped = useMemo(() => groupByDate(filtered), [filtered]);
  const unreadCount = items.filter((n) => !n.read).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markOneRead = (id: string) => {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  return (
    <div className="min-h-screen bg-background max-w-[480px] mx-auto pb-20">
      <MobilePageHeader
        title="알림"
        badge={
          unreadCount > 0 ? (
            <span className="text-primary text-sm">{unreadCount}</span>
          ) : null
        }
        rightAction={
          unreadCount > 0 ? (
            <button
              type="button"
              onClick={markAllRead}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              모두 읽음
            </button>
          ) : null
        }
      >
        <div className="px-4 pb-3">
          <TabBar
            tabs={[
              { key: "all", label: "전체", count: items.length },
              { key: "unread", label: "안읽음", count: unreadCount },
            ]}
            value={filter}
            onChange={(k) => setFilter(k as Filter)}
          />
        </div>
      </MobilePageHeader>

      <main>
        {grouped.length === 0 ? (
          <EmptyState
            emoji="🔔"
            title={
              filter === "unread" ? "읽지 않은 알림이 없어요" : "알림이 없어요"
            }
          />
        ) : (
          grouped.map((group) => (
            <section key={group.label}>
              <h2 className="px-4 pt-4 pb-2 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                {group.label}
              </h2>
              <ul className="divide-y divide-border">
                {group.items.map((n) => (
                  <NotificationItem
                    key={n.id}
                    notification={n}
                    onClick={() => markOneRead(n.id)}
                  />
                ))}
              </ul>
            </section>
          ))
        )}
      </main>

      <BottomTabs />
    </div>
  );
}

interface NotificationItemProps {
  notification: AppNotification;
  onClick: () => void;
}

function NotificationItem({ notification: n, onClick }: NotificationItemProps) {
  const content = (
    <div
      className={cn(
        "flex gap-3 px-4 py-3 transition-colors",
        n.read ? "hover:bg-muted/40" : "bg-primary/5 hover:bg-primary/10",
      )}
    >
      <div className="h-10 w-10 flex-shrink-0 rounded-full bg-card border border-border flex items-center justify-center text-lg">
        {TYPE_ICON[n.type]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2">
          <p
            className={cn(
              "text-sm",
              n.read
                ? "font-medium text-foreground"
                : "font-semibold text-foreground",
            )}
          >
            {n.title}
          </p>
          <span className="text-[11px] text-muted-foreground flex-shrink-0 tabular-nums">
            {formatRelativeShort(n.createdAt)}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
          {n.body}
        </p>
      </div>
      {!n.read && (
        <span className="self-center h-2 w-2 rounded-full bg-primary flex-shrink-0" />
      )}
    </div>
  );

  return (
    <li>
      {n.href ? (
        <Link href={n.href} onClick={onClick} className="block">
          {content}
        </Link>
      ) : (
        <button type="button" onClick={onClick} className="w-full text-left">
          {content}
        </button>
      )}
    </li>
  );
}
