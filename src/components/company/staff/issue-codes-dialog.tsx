"use client";

import { useState } from "react";
import { Check, Copy, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { generateInviteCode } from "@/lib/mock-staff";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface IssueCodesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onIssued: (codes: string[]) => void;
}

const EXPIRY_OPTIONS = [
  { key: 7, label: "7일" },
  { key: 14, label: "14일" },
  { key: 30, label: "30일" },
  { key: 90, label: "90일" },
];

export function IssueCodesDialog({
  open,
  onOpenChange,
  onIssued,
}: IssueCodesDialogProps) {
  const [count, setCount] = useState(1);
  const [expiryDays, setExpiryDays] = useState(14);
  const [issued, setIssued] = useState<string[]>([]);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleClose = (next: boolean) => {
    if (!next) {
      setIssued([]);
      setCount(1);
      setExpiryDays(14);
      setCopiedAll(false);
      setCopiedIdx(null);
    }
    onOpenChange(next);
  };

  const handleIssue = () => {
    const codes = Array.from({ length: count }, () => generateInviteCode());
    setIssued(codes);
    onIssued(codes);
  };

  const handleCopyAll = async () => {
    await navigator.clipboard.writeText(issued.join("\n"));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1500);
  };

  const handleCopyOne = async (code: string, idx: number) => {
    await navigator.clipboard.writeText(code);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1200);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md sm:max-w-md">
        {issued.length === 0 ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-lg">초대 코드 발급</DialogTitle>
              <DialogDescription>
                직원에게 전달할 초대 코드를 생성합니다.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2">
              <div>
                <label
                  htmlFor="count"
                  className="text-sm font-medium text-foreground mb-2 block"
                >
                  발급 갯수
                </label>
                <Input
                  id="count"
                  type="number"
                  min={1}
                  max={50}
                  value={count}
                  onChange={(e) =>
                    setCount(
                      Math.max(1, Math.min(50, Number(e.target.value) || 1)),
                    )
                  }
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  최대 50개 한 번에 발급 가능
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-foreground mb-2">
                  만료 기간
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {EXPIRY_OPTIONS.map((opt) => {
                    const active = expiryDays === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setExpiryDays(opt.key)}
                        className={cn(
                          "py-2 rounded-lg text-sm font-medium border transition-colors",
                          active
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border bg-card text-muted-foreground hover:bg-muted",
                        )}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <DialogFooter>
              <DialogClose
                render={
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-10 rounded-full text-sm"
                  />
                }
              >
                취소
              </DialogClose>
              <Button
                onClick={handleIssue}
                size="lg"
                className="h-10 rounded-full text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Sparkles className="h-4 w-4 mr-1.5" />
                {count}개 발급
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-lg">
                ✨ {issued.length}개 발급 완료
              </DialogTitle>
              <DialogDescription>
                아래 코드를 직원에게 전달하세요. {expiryDays}일 후 만료됩니다.
              </DialogDescription>
            </DialogHeader>

            <div className="py-2">
              <div className="max-h-64 overflow-y-auto rounded-xl border border-border bg-muted/30 divide-y divide-border">
                {issued.map((code, i) => (
                  <div
                    key={code}
                    className="flex items-center justify-between gap-2 px-3 py-2.5"
                  >
                    <span className="font-mono text-sm font-medium text-foreground tracking-wide">
                      {code}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyOne(code, i)}
                      className="p-1.5 rounded-md text-muted-foreground hover:bg-card hover:text-foreground transition-colors"
                      aria-label="코드 복사"
                    >
                      {copiedIdx === i ? (
                        <Check className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopyAll}
                className="mt-2 w-full inline-flex items-center justify-center gap-1.5 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
              >
                {copiedAll ? (
                  <>
                    <Check className="h-4 w-4" />
                    전체 복사됨
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    전체 코드 복사
                  </>
                )}
              </button>
            </div>

            <DialogFooter>
              <DialogClose
                render={
                  <Button
                    size="lg"
                    className="h-10 rounded-full text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
                  />
                }
              >
                완료
              </DialogClose>
            </DialogFooter>
          </>
        )}

        <DialogClose
          render={
            <button
              type="button"
              className="absolute right-3 top-3 p-1.5 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              aria-label="닫기"
            />
          }
        >
          <X className="h-4 w-4" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
