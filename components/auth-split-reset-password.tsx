"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, CircleCheck, Eye, EyeOff } from "lucide-react";
import { z } from "zod";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { PasswordStrength, isStrongPassword } from "@/components/ui/twe-ui/password-strength";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import { AuthPanel } from "@/components/auth/auth-panel";

const DEFAULT_HOME_HREF = "/";
const DEFAULT_SIGN_IN_HREF = "/sign-in";
const DEFAULT_EMAIL = "you@example.com";

const resetPasswordSchema = z
  .object({
    password: z.string().refine(isStrongPassword, "Meet every password requirement."),
    confirm: z.string(),
  })
  .refine((values) => values.confirm === values.password, {
    message: "Passwords don't match.",
    path: ["confirm"],
  });

type ResetPasswordErrors = Partial<Record<keyof z.infer<typeof resetPasswordSchema>, string[]>>;

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [errors, setErrors] = useState<ResetPasswordErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = resetPasswordSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) return setErrors(z.flattenError(result.error).fieldErrors);
    setErrors({});
    setIsDone(true);
  }

  return (
    <div className="grid min-h-svh w-full bg-background lg:grid-cols-2">
      <main className="flex flex-col px-6 py-8 sm:px-10">
        <Logo href={DEFAULT_HOME_HREF} />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          {isDone ? (
            <div>
              <span className="grid size-11 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CircleCheck className="size-5" />
              </span>
              <h1 className="mt-6 text-2xl font-semibold tracking-tight">Password updated</h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                You're all set. We signed you out on other devices to keep your account safe.
              </p>
              <Link href={DEFAULT_SIGN_IN_HREF} className={cn(buttonVariants(), "mt-8 h-10 w-full rounded-xl")}>
                Continue to sign in
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-semibold tracking-tight">Choose a new password</h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                For <span className="font-medium text-foreground">{DEFAULT_EMAIL}</span>. Use one you don't use anywhere
                else.
              </p>
              <form className="mt-8 grid gap-4" noValidate onSubmit={handleSubmit}>
                <Field data-invalid={!!errors.password}>
                  <FieldLabel htmlFor="split-reset-password">New password</FieldLabel>
                  <InputGroup className="h-10 rounded-xl">
                    <InputGroupInput
                      id="split-reset-password"
                      name="password"
                      type={isVisible ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="••••••••"
                      autoComplete="new-password"
                      aria-describedby="split-reset-password-description"
                      aria-invalid={!!errors.password}
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        size="icon-xs"
                        aria-label={isVisible ? "Hide password" : "Show password"}
                        aria-pressed={isVisible}
                        onClick={() => setIsVisible(!isVisible)}
                      >
                        {isVisible ? <EyeOff /> : <Eye />}
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                  <PasswordStrength id="split-reset-password-description" value={password} />
                  <FieldError>{errors.password?.[0]}</FieldError>
                </Field>
                <Field data-invalid={!!errors.confirm}>
                  <FieldLabel htmlFor="split-reset-confirm">Confirm password</FieldLabel>
                  <Input
                    id="split-reset-confirm"
                    name="confirm"
                    type={isVisible ? "text" : "password"}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    aria-invalid={!!errors.confirm}
                    className="h-10 rounded-xl"
                  />
                  <FieldError>{errors.confirm?.[0]}</FieldError>
                </Field>
                <Button type="submit" className="h-10 rounded-xl">
                  Update password
                </Button>
              </form>
              <Link
                href={DEFAULT_SIGN_IN_HREF}
                className="mt-8 flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="size-4" /> Back to sign in
              </Link>
            </>
          )}
        </div>
      </main>
      <AuthPanel />
    </div>
  );
}

