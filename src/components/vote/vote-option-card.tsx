"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import Image from "next/image";

interface VoteOptionCardProps {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
  disabled?: boolean;
}

export function VoteOptionCard({
  id,
  name,
  description,
  imageUrl,
  isSelected,
  onSelect,
  disabled = false,
}: VoteOptionCardProps) {
  return (
    <Card
      className={`rounded-2xl border-2 transition-all cursor-pointer ${
        isSelected
          ? "border-primary bg-primary/5 shadow-md"
          : "border-border hover:border-primary/30 hover:bg-muted/50"
      } ${disabled ? "opacity-60 cursor-not-allowed" : ""}`}
      onClick={() => !disabled && onSelect(id)}
    >
      <CardContent className="p-4 flex items-center gap-4">
        <div className="relative h-20 w-20 rounded-xl overflow-hidden flex-shrink-0 bg-muted">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground text-base">{name}</h3>
          <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
            {description}
          </p>
        </div>
        <div
          className={`flex items-center justify-center h-6 w-6 rounded-full flex-shrink-0 transition-colors ${
            isSelected
              ? "bg-primary text-primary-foreground"
              : "border-2 border-muted-foreground/30"
          }`}
        >
          {isSelected && <Check className="h-4 w-4" strokeWidth={3} />}
        </div>
      </CardContent>
    </Card>
  );
}
