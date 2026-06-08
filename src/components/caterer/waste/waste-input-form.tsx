"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface WasteInputFormProps {
  wasteAmount: string;
  onWasteAmountChange: (value: string) => void;
  providedAmount: number;
  memo: string;
  onMemoChange: (value: string) => void;
}

export function WasteInputForm({
  wasteAmount,
  onWasteAmountChange,
  providedAmount,
  memo,
  onMemoChange,
}: WasteInputFormProps) {
  const wasteNum = parseFloat(wasteAmount) || 0;
  const wasteRate = providedAmount > 0 ? (wasteNum / providedAmount) * 100 : 0;

  const getRateColor = (rate: number) => {
    if (rate < 8) return "text-green-600";
    if (rate <= 15) return "text-amber-600";
    return "text-red-600";
  };

  const getRateBgColor = (rate: number) => {
    if (rate < 8) return "bg-green-50";
    if (rate <= 15) return "bg-amber-50";
    return "bg-red-50";
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">잔반량 입력</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Waste amount input */}
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">
            잔반량 (kg)
          </label>
          <div className="relative">
            <input
              type="number"
              inputMode="decimal"
              step="0.1"
              min="0"
              value={wasteAmount}
              onChange={(e) => onWasteAmountChange(e.target.value)}
              className="w-full h-14 px-4 pr-12 text-2xl font-semibold text-foreground bg-muted/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
              placeholder="0"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-muted-foreground">
              kg
            </span>
          </div>
        </div>

        {/* Calculated waste rate */}
        {providedAmount > 0 && wasteNum > 0 && (
          <div className={cn("rounded-xl p-4 text-center", getRateBgColor(wasteRate))}>
            <p className="text-sm text-muted-foreground mb-1">자동 계산된 잔반율</p>
            <p className={cn("text-3xl font-bold", getRateColor(wasteRate))}>
              약 {wasteRate.toFixed(1)}%
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {wasteRate < 8
                ? "훌륭해요! 목표치 이내입니다"
                : wasteRate <= 15
                  ? "괜찮아요, 조금 더 줄여볼까요?"
                  : "잔반이 많아요. 개선이 필요해요"}
            </p>
          </div>
        )}

        {/* Memo */}
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">
            메모 (선택)
          </label>
          <Textarea
            value={memo}
            onChange={(e) => onMemoChange(e.target.value)}
            placeholder="특이사항이나 메모를 입력하세요..."
            className="min-h-[80px] resize-none"
          />
        </div>
      </CardContent>
    </Card>
  );
}
