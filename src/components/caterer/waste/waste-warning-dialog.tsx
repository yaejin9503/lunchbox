"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface WasteWarningDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  wasteAmount: number;
  providedAmount: number;
  onConfirm: () => void;
}

export function WasteWarningDialog({
  open,
  onOpenChange,
  wasteAmount,
  providedAmount,
  onConfirm,
}: WasteWarningDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-[340px] rounded-2xl">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-center">
            정말 맞는 값이에요?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center">
            입력한 잔반량({wasteAmount}kg)이 제공량({providedAmount}kg)보다 큽니다.
            <br />
            다시 확인해 주세요.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-row gap-2">
          <AlertDialogCancel className="flex-1 m-0">취소</AlertDialogCancel>
          <AlertDialogAction
            className="flex-1 m-0 bg-primary hover:bg-primary/90"
            onClick={onConfirm}
          >
            저장하기
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
