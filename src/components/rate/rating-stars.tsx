"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

const RATING_LABELS = ["", "별로예요", "그냥 그래요", "괜찮아요", "맛있어요", "최고예요"];

export function RatingStars({ value, onChange, disabled = false }: RatingStarsProps) {
  const [hover, setHover] = useState(0);
  const display = hover || value;
  const label = RATING_LABELS[display] ?? "";

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={disabled}
            onMouseEnter={() => !disabled && setHover(star)}
            onMouseLeave={() => !disabled && setHover(0)}
            onClick={() => !disabled && onChange(star)}
            className={cn(
              "p-1 transition-transform",
              !disabled && "hover:scale-110 active:scale-95",
            )}
            aria-label={`${star}점`}
          >
            <Star
              className={cn(
                "h-12 w-12 transition-colors",
                star <= display
                  ? "fill-primary text-primary"
                  : "fill-muted text-muted",
              )}
            />
          </button>
        ))}
      </div>
      <p
        className={cn(
          "mt-3 text-sm font-medium transition-colors",
          display > 0 ? "text-foreground" : "text-muted-foreground/60",
        )}
      >
        {label || "별을 선택해 주세요"}
      </p>
    </div>
  );
}
