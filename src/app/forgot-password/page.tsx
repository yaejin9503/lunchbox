"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const canSubmit = email.trim().length > 0 && !submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    // TODO: Replace with Supabase Auth resetPasswordForEmail
    await new Promise((r) => setTimeout(r, 500));
    setSubmitting(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-[420px]">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-foreground">🥪 Lunchbox</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            비밀번호 재설정
          </p>
        </div>

        <Card className="rounded-2xl border border-border shadow-sm">
          <CardContent className="p-6">
            <AnimatePresence mode="wait" initial={false}>
              {!sent ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="text-center mb-5">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-3">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-lg font-semibold text-foreground">
                      이메일을 입력해 주세요
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      가입한 이메일로 재설정 링크를 보내드립니다
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-foreground mb-2 block"
                    >
                      이메일
                    </label>
                    <Input
                      id="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      disabled={submitting}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={!canSubmit}
                    size="lg"
                    className="mt-5 w-full h-12 rounded-full text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
                  >
                    {submitting ? "전송 중..." : "재설정 링크 받기"}
                  </Button>

                  <p className="mt-5 text-center text-xs">
                    <Link
                      href="/login"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      로그인으로 돌아가기
                    </Link>
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  className="text-center py-2"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
                    className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 mb-4"
                  >
                    <CheckCircle2 className="h-7 w-7 text-emerald-600" />
                  </motion.div>
                  <h2 className="text-lg font-semibold text-foreground">
                    메일을 확인해 주세요
                  </h2>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    <span className="font-medium text-foreground">{email}</span>{" "}
                    으로 재설정 링크를 보냈습니다.
                    <br />
                    메일이 안 보이면 스팸함도 확인해 주세요.
                  </p>

                  <Button
                    render={<Link href="/login" />}
                    nativeButton={false}
                    size="lg"
                    className="mt-6 w-full h-12 rounded-full text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    로그인으로 돌아가기
                  </Button>

                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-3 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    다른 이메일로 다시 보내기
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
