"use client";

import { Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface CompanyTopBarProps {
  companyName?: string;
  employeeCount?: number;
  unreadCount?: number;
  userName?: string;
  userAvatar?: string;
}

export function CompanyTopBar({
  companyName = "ABC테크",
  employeeCount = 142,
  unreadCount = 3,
  userName = "관리자",
  userAvatar,
}: CompanyTopBarProps) {
  const today = new Date();
  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];
  const formattedDate = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일 (${dayNames[today.getDay()]})`;

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-card px-4 py-3 border-b border-border lg:px-6">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-foreground">{companyName}</span>
          <Badge
            variant="secondary"
            className="text-xs font-medium bg-blue-100 text-blue-700 border-0"
          >
            계약회사
          </Badge>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
        <span>{formattedDate}</span>
        <span className="text-foreground font-medium">직원 {employeeCount}명</span>
      </div>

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
          <AvatarFallback className="bg-blue-100 text-blue-700 text-sm font-medium">
            {userName.charAt(0)}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
