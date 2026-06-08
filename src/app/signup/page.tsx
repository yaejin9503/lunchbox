import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "회원가입",
};

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-[420px]">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-foreground">🥪 Lunchbox</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            초대 코드로 시작해 주세요
          </p>
        </div>

        <Card className="rounded-2xl border border-border shadow-sm">
          <CardContent className="p-6">
            <SignupForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
