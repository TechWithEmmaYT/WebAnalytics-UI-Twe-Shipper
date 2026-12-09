"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ShieldCheck } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { Logo } from "@/components/brand/logo";
import { AuthPanel } from "@/components/auth/auth-panel";
import { useRouter } from "next/navigation";
import { routes } from "@/lib/routes";

const CODE_LENGTH = 6;

const DEFAULT_HOME_HREF = "/";
const DEFAULT_SIGN_IN_HREF = "/sign-in";
const DEFAULT_APP_NAME = "Authenticator";
const DEFAULT_TRUST_DAYS = 30;

type Method = "app" | "backup";

const codeSchemas = {
  app: z.string().regex(/^\d{6}$/, "Enter the 6-digit code from your app."),
  backup: z.string().trim().min(8, "Enter a full backup code."),
} satisfies Record<Method, z.ZodType<string>>;

export default function TwoFactor() {
  const router = useRouter();
  const [method, setMethod] = useState<Method>("app");
  const [code, setCode] = useState("");
  const [backupCode, setBackupCode] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = codeSchemas[method].safeParse(method === "app" ? code : backupCode);
    setError(result.success ? "" : result.error.issues[0].message);
    if (result.success) router.push(routes.dashboard);
  }

  function switchMethod() {
    setMethod(method === "app" ? "backup" : "app");
    setError("");
  }

  return (
    <div className="grid min-h-svh w-full bg-background lg:grid-cols-2">
      <main className="flex flex-col px-6 py-8 sm:px-10">
        <Logo href={DEFAULT_HOME_HREF} />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <span className="grid size-11 place-items-center rounded-2xl border bg-muted/50 text-primary shadow-xs">
            <ShieldCheck className="size-5" />
          </span>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">Two-step verification</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {method === "app"
              ? `Open your ${DEFAULT_APP_NAME} app and enter the 6-digit code for Plumbline.`
              : "Enter one of the backup codes you saved when you turned on two-step verification."}
          </p>

          <form className="mt-8 grid gap-5" noValidate onSubmit={handleSubmit}>
            {method === "app" ? (
              <Field data-invalid={!!error}>
                <FieldLabel htmlFor="split-two-factor-code" className="sr-only">
                  Verification code
                </FieldLabel>
                <InputOTP
                  id="split-two-factor-code"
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
            ) : (
              <Field data-invalid={!!error}>
                <FieldLabel htmlFor="split-two-factor-backup">Backup code</FieldLabel>
                <Input
                  id="split-two-factor-backup"
                  value={backupCode}
                  onChange={(event) => setBackupCode(event.target.value)}
                  placeholder="xxxx-xxxx"
                  autoComplete="one-time-code"
                  aria-invalid={!!error}
                  className="h-10 rounded-xl font-mono tracking-widest"
                />
                <FieldError>{error}</FieldError>
              </Field>
            )}

            <Field orientation="horizontal">
              <Checkbox id="split-two-factor-trust" defaultChecked />
              <FieldLabel htmlFor="split-two-factor-trust" className="text-sm font-normal text-muted-foreground">
                Trust this device for {DEFAULT_TRUST_DAYS} days
              </FieldLabel>
            </Field>

            <Button type="submit" className="h-10 rounded-xl">
              Verify and sign in
            </Button>
          </form>

          <div className="mt-8 flex flex-col gap-2 text-sm text-muted-foreground">
            <p>
              {method === "app" ? "Lost your phone?" : "Have your phone?"}{" "}
              <button
                type="button"
                onClick={switchMethod}
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                {method === "app" ? "Use a backup code" : "Use your authenticator app"}
              </button>
            </p>
            <Link href={DEFAULT_SIGN_IN_HREF} className="font-medium text-foreground underline-offset-4 hover:underline">
              Sign in with a different account
            </Link>
          </div>
        </div>
      </main>
      <AuthPanel />
    </div>
  );
}

