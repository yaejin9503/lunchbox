"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface VoteHeaderProps {
  title?: string;
}

export function VoteHeader({ title = "다음 주 메뉴 투표" }: VoteHeaderProps) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-10 flex items-center bg-background px-4 py-3 border-b border-border">
      <button
        onClick={() => router.back()}
        className="flex items-center justify-center h-10 w-10 -ml-2 rounded-full hover:bg-muted transition-colors"
        aria-label="뒤로 가기"
      >
        <ChevronLeft className="h-6 w-6 text-foreground" />
      </button>
      <h1 className="flex-1 text-center text-lg font-semibold text-foreground pr-10">
        {title}
      </h1>
    </header>
  );
}
