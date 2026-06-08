"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, CheckCircle2, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Step = "code" | "account";

// Mock invite code lookup
interface InviteResult {
  companyName: string;
  role: "user" | "caterer" | "company";
}

const VALID_CODES: Record<string, InviteResult> = {
  "ABC7K3M9P2": { companyName: "ABC테크", role: "user" },
  "DEF4N8R1J5": { companyName: "DEF상사", role: "user" },
  "GHI2H6V8L7": { companyName: "한솥푸드", role: "caterer" },
};

function normalizeCode(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
}

function lookupCode(code: string): InviteResult | "expired" | null {
  const normalized = normalizeCode(code);
  if (normalized === "EXPIRED123") return "expired";
  return VALID_CODES[normalized] ?? null;
}

export function SignupForm() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("code");
  const [code, setCode] = useState("");
  const [validating, setValidating] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [invite, setInvite] = useState<InviteResult | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreeRequired, setAgreeRequired] = useState(false);
  const [agreeMarketing, setAgreeMarketing] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleCodeSubmit = async () => {
    if (code.trim().length === 0 || validating) return;
    setCodeError(null);
    setValidating(true);
    await new Promise((r) => setTimeout(r, 400));
    const result = lookupCode(code);
    setValidating(false);
    if (result === null) {
      setCodeError("유효하지 않은 코드입니다. 관리자에게 문의해 주세요.");
      return;
    }
    if (result === "expired") {
      setCodeError("만료되었거나 이미 사용된 코드입니다.");
      return;
    }
    setInvite(result);
    setStep("account");
  };

  const passwordOk = password.length >= 8;
  const matchOk = password.length > 0 && password === passwordConfirm;
  const canSubmit =
    name.trim().length > 0 &&
    email.trim().length > 0 &&
    passwordOk &&
    matchOk &&
    agreeRequired &&
    !submitting;

  const handleAccountSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    // TODO: Replace with Supabase Auth signUp
    await new Promise((r) => setTimeout(r, 600));
    router.push("/login?signup=success");
  };

  const roleLabel =
    invite?.role === "caterer"
      ? "급식업체"
      : invite?.role === "company"
      ? "관리자"
      : "직원";

  return (
    <AnimatePresence mode="wait" initial={false}>
      {step === "code" ? (
        <motion.div
          key="code"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.18 }}
        >
          <div className="text-center mb-6">
            <h2 className="text-lg font-semibold text-foreground">
              초대 코드를 입력해 주세요
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              회사 관리자에게 받은 코드를 입력해 주세요
            </p>
          </div>

          <div>
            <label
              htmlFor="invite-code"
              className="text-sm font-medium text-foreground mb-2 block"
            >
              초대 코드
            </label>
            <Input
              id="invite-code"
              value={code}
              onChange={(e) => {
                setCode(normalizeCode(e.target.value));
                if (codeError) setCodeError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCodeSubmit();
              }}
              placeholder="예: ABC7K3M9P2"
              className="h-14 text-center text-lg font-mono tracking-[0.3em] uppercase"
              autoComplete="off"
              spellCheck={false}
            />
            {codeError && (
              <p className="mt-2 text-sm text-destructive font-medium" role="alert">
                {codeError}
              </p>
            )}
          </div>

          <Button
            onClick={handleCodeSubmit}
            disabled={code.length === 0 || validating}
            size="lg"
            className="mt-5 w-full h-12 rounded-full text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
          >
            {validating ? "확인 중..." : "코드 확인"}
          </Button>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            초대 코드가 없으세요?{" "}
            <span className="text-foreground font-medium">
              회사 관리자에게 문의
            </span>
            해 주세요
          </p>

          <p className="mt-2 text-center text-xs">
            <Link
              href="/login"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              이미 계정이 있나요? <span className="text-primary font-medium">로그인</span>
            </Link>
          </p>
        </motion.div>
      ) : (
        <motion.div
          key="account"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            onClick={() => {
              setStep("code");
              setInvite(null);
            }}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            코드 다시 입력
          </button>

          {/* Invite badge */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/5 border border-primary/20 mb-5">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <p className="text-sm">
              <span className="font-semibold text-foreground">
                {invite?.companyName}
              </span>{" "}
              <span className="text-muted-foreground">{roleLabel}으로 가입합니다</span>
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-foreground mb-2 block">
                이름
              </label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                autoComplete="name"
              />
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-medium text-foreground mb-2 block">
                이메일
              </label>
              <Input
                id="email"
                type="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="password" className="text-sm font-medium text-foreground mb-2 block">
                비밀번호
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="8자 이상"
                  autoComplete="new-password"
                  className="pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                  tabIndex={-1}
                  aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {password.length > 0 && !passwordOk && (
                <p className="mt-1 text-xs text-destructive">비밀번호는 8자 이상이어야 합니다</p>
              )}
            </div>

            <div>
              <label
                htmlFor="password-confirm"
                className="text-sm font-medium text-foreground mb-2 block"
              >
                비밀번호 확인
              </label>
              <Input
                id="password-confirm"
                type={showPassword ? "text" : "password"}
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
                placeholder="비밀번호 재입력"
                autoComplete="new-password"
              />
              {passwordConfirm.length > 0 && !matchOk && (
                <p className="mt-1 text-xs text-destructive">비밀번호가 일치하지 않습니다</p>
              )}
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <Checkbox
              id="agree-required"
              checked={agreeRequired}
              onChange={setAgreeRequired}
              required
              label="(필수) 서비스 이용약관 · 개인정보 처리방침 동의"
            />
            <Checkbox
              id="agree-marketing"
              checked={agreeMarketing}
              onChange={setAgreeMarketing}
              label="(선택) 마케팅 정보 수신 동의"
            />
          </div>

          <Button
            onClick={handleAccountSubmit}
            disabled={!canSubmit}
            size="lg"
            className="mt-6 w-full h-12 rounded-full text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
          >
            {submitting ? "가입 중..." : "가입하기"}
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CheckboxProps {
  id: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  required?: boolean;
}

function Checkbox({ id, checked, onChange, label, required }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="flex items-start gap-2 cursor-pointer select-none"
    >
      <button
        type="button"
        id={id}
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "mt-0.5 h-5 w-5 rounded-md border-2 flex items-center justify-center transition-colors flex-shrink-0",
          checked
            ? "bg-primary border-primary text-primary-foreground"
            : "border-border bg-card hover:border-primary/50",
        )}
      >
        {checked && <CheckCircle2 className="h-3.5 w-3.5" />}
      </button>
      <span className={cn("text-sm leading-5", required ? "text-foreground" : "text-muted-foreground")}>
        {label}
      </span>
    </label>
  );
}
