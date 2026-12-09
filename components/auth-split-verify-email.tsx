"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { MailCheck } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { Logo } from "@/components/brand/logo";
import { AuthPanel } from "@/components/auth/auth-panel";
import { useRouter } from "next/navigation";
import { routes } from "@/lib/routes";

const CODE_LENGTH = 6;
const RESEND_SECONDS = 30;

const DEFAULT_HOME_HREF = "/";
const DEFAULT_SIGN_UP_HREF = "/sign-up";
const DEFAULT_EMAIL = "you@example.com";

const codeSchema = z.string().regex(/^\d{6}$/, "Enter the 6-digit code from your email.");

export default function VerifyEmail() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = codeSchema.safeParse(code);
    setError(result.success ? "" : result.error.issues[0].message);
    if (result.success) router.push(routes.welcome);
  }

  useEffect(() => {
    if (secondsLeft === 0) return;
    const timer = window.setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  return (
    <div className="grid min-h-svh w-full bg-background lg:grid-cols-2">
      <main className="flex flex-col px-6 py-8 sm:px-10">
        <Logo href={DEFAULT_HOME_HREF} />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <span className="grid size-11 place-items-center rounded-2xl border bg-muted/50 text-primary shadow-xs">
            <MailCheck className="size-5" />
          </span>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">Check your email</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            We sent a 6-digit code to <span className="font-medium text-foreground">{DEFAULT_EMAIL}</span>. It expires
            in 10 minutes.
          </p>
          <form className="mt-8 grid gap-5" noValidate onSubmit={handleSubmit}>
            <Field data-invalid={!!error}>
              <FieldLabel htmlFor="split-verify-code" className="sr-only">
                Verification code
              </FieldLabel>
              <InputOTP
                id="split-verify-code"
                maxLength={CODE_LENGTH}
                value={code}
                onChange={setCode}
                aria-invalid={!!error}
                containerClassName="w-full gap-2"
              >
                <InputOTPGroup className="flex-1">
                  <InputOTPSlot index={0} className="h-12 flex-1 text-lg" />
                  <InputOTPSlot index={1} className="h-12 flex-1 text-lg" />
                  <InputOTPSlot index={2} className="h-12 flex-1 text-lg" />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup className="flex-1">
                  <InputOTPSlot index={3} className="h-12 flex-1 text-lg" />
                  <InputOTPSlot index={4} className="h-12 flex-1 text-lg" />
                  <InputOTPSlot index={5} className="h-12 flex-1 text-lg" />
                </InputOTPGroup>
              </InputOTP>
              <FieldError>{error}</FieldError>
            </Field>
            <Button type="submit" className="h-10 rounded-xl">
              Verify and continue
            </Button>
          </form>
          <div className="mt-8 flex flex-col gap-2 text-sm text-muted-foreground">
            <p>
              Didn't get a code?{" "}
              <button
                type="button"
                disabled={secondsLeft > 0}
                onClick={() => setSecondsLeft(RESEND_SECONDS)}
                className="font-medium text-foreground tabular-nums underline-offset-4 hover:underline disabled:text-muted-foreground disabled:no-underline"
              >
                {secondsLeft > 0 ? `Resend in ${secondsLeft}s` : "Resend code"}
              </button>
            </p>
            <Link href={DEFAULT_SIGN_UP_HREF} className="font-medium text-foreground underline-offset-4 hover:underline">
              Use a different email
            </Link>
          </div>
        </div>
      </main>
      <AuthPanel />
    </div>
  );
}

