"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface WasteHeaderProps {
  title?: string;
}

export function WasteHeader({ title = "잔반 입력" }: WasteHeaderProps) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 flex items-center gap-3 bg-card px-4 py-3 border-b border-border">
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9"
        onClick={() => router.back()}
      >
        <ArrowLeft className="h-5 w-5" />
      </Button>
      <h1 className="text-lg font-semibold text-foreground">{title}</h1>
    </header>
  );
}
