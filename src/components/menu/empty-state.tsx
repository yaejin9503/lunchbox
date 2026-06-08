"use client";

import { Salad } from "lucide-react";

interface EmptyStateProps {
  message?: string;
}

export function EmptyState({
  message = "식단이 등록되지 않았어요",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="flex items-center justify-center h-20 w-20 rounded-full bg-muted mb-4">
        <Salad className="h-10 w-10 text-muted-foreground" />
      </div>
      <p className="text-muted-foreground text-center">{message}</p>
    </div>
  );
}
