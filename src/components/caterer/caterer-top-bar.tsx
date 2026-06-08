"use client";

import { Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface CatererTopBarProps {
  businessName?: string;
  contractCount?: number;
  unreadCount?: number;
  userName?: string;
  userAvatar?: string;
}

export function CatererTopBar({
  businessName = "한솥푸드",
  contractCount = 12,
  unreadCount = 5,
  userName = "운영자",
  userAvatar,
}: CatererTopBarProps) {
  const today = new Date();
  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];
  const formattedDate = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일 (${dayNames[today.getDay()]})`;

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-card px-4 py-3 border-b border-border lg:px-6">
      {/* Left: Business name + role badge */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-foreground">{businessName}</span>
          <Badge variant="secondary" className="text-xs font-medium bg-primary/10 text-primary border-0">
            급식업체
          </Badge>
        </div>
      </div>

      {/* Center: Date + contract count (hidden on mobile) */}
      <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
        <span>{formattedDate}</span>
        <span className="text-foreground font-medium">계약 {contractCount}곳</span>
      </div>

      {/* Right: Notifications + Avatar */}
      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-full hover:bg-muted transition-colors">
          <Bell className="h-5 w-5 text-foreground" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1.5 text-xs bg-primary text-primary-foreground border-0">
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </button>
        <Avatar className="h-8 w-8">
          <AvatarImage src={userAvatar} alt={userName} />
          <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
            {userName.charAt(0)}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
