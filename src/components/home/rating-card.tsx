"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface RatingCardProps {
  hasRated?: boolean;
  existingRating?: number;
}

export function RatingCard({ hasRated = false, existingRating = 0 }: RatingCardProps) {
  const [rating, setRating] = useState(existingRating);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isRated, setIsRated] = useState(hasRated);

  const handleRatingSubmit = () => {
    if (rating > 0) {
      setIsRated(true);
    }
  };

  const displayRating = hoveredRating || rating;

  return (
    <Card className="rounded-2xl border border-border shadow-sm">
      <CardContent className="p-4">
        <h3 className="font-semibold text-foreground mb-3">오늘 점심 만족도</h3>
        <div className="flex items-center justify-center gap-2 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              disabled={isRated}
              onMouseEnter={() => !isRated && setHoveredRating(star)}
              onMouseLeave={() => !isRated && setHoveredRating(0)}
              onClick={() => !isRated && setRating(star)}
              className={`transition-transform ${!isRated && "hover:scale-110"}`}
            >
              <Star
                className={`h-8 w-8 ${
                  star <= displayRating
                    ? "fill-primary text-primary"
                    : "fill-muted text-muted"
                } transition-colors`}
              />
            </button>
          ))}
        </div>
        {isRated ? (
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>평가 완료</span>
            <span className="text-primary font-medium">⭐ {rating}점</span>
          </div>
        ) : (
          <Button
            onClick={handleRatingSubmit}
            disabled={rating === 0}
            variant="outline"
            size="lg"
            className="w-full h-12 rounded-full text-base font-semibold border-primary text-primary hover:bg-primary/10 disabled:opacity-50"
          >
            평가하기
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
