"use client";

import { Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface TopBarProps {
  unreadCount?: number;
  userName?: string;
  userAvatar?: string;
}

export function TopBar({ unreadCount = 3, userName = "김예진", userAvatar }: TopBarProps) {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-background px-4 py-3 border-b border-border">
      <div className="flex items-center gap-2">
        <span className="text-xl">🥪</span>
        <span className="text-lg font-semibold text-foreground">Lunchbox</span>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-full hover:bg-muted transition-colors">
          <Bell className="h-5 w-5 text-foreground" />
          {unreadCount > 0 && (
            <Badge 
              className="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1.5 text-xs bg-primary text-primary-foreground border-0"
            >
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
