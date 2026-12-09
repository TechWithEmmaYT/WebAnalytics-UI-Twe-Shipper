"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, MailCheck } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/brand/logo";
import { AuthPanel } from "@/components/auth/auth-panel";

const DEFAULT_HOME_HREF = "/";
const DEFAULT_SIGN_IN_HREF = "/sign-in";

const forgotPasswordSchema = z.object({
  email: z.email("Enter a valid email address."),
});

type ForgotPasswordErrors = Partial<Record<keyof z.infer<typeof forgotPasswordSchema>, string[]>>;

export default function ForgotPassword() {
  const [sentTo, setSentTo] = useState("");
  const [errors, setErrors] = useState<ForgotPasswordErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = forgotPasswordSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) return setErrors(z.flattenError(result.error).fieldErrors);
    setErrors({});
    setSentTo(result.data.email);
  }

  return (
    <div className="grid min-h-svh w-full bg-background lg:grid-cols-2">
      <main className="flex flex-col px-6 py-8 sm:px-10">
        <Logo href={DEFAULT_HOME_HREF} />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="text-2xl font-semibold tracking-tight">Reset your password</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Enter the email you signed up with and we'll send a reset link.
          </p>
          {sentTo ? (
            <div className="mt-8 rounded-2xl border bg-muted/40 p-5">
              <MailCheck className="size-5 text-primary" />
              <p className="mt-3 text-sm">
                Reset link sent to <span className="font-medium">{sentTo}</span>. It expires in 30 minutes.
              </p>
              <Button variant="outline" className="mt-4 h-9 rounded-xl" onClick={() => setSentTo("")}>
                Use a different email
              </Button>
            </div>
          ) : (
            <form className="mt-8 grid gap-4" noValidate onSubmit={handleSubmit}>
              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="split-forgot-email">Email</FieldLabel>
                <Input
                  id="split-forgot-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  className="h-10 rounded-xl"
                />
                <FieldError>{errors.email?.[0]}</FieldError>
              </Field>
              <Button type="submit" className="h-10 rounded-xl">
                Send reset link
              </Button>
            </form>
          )}
          <Link
            href={DEFAULT_SIGN_IN_HREF}
            className="mt-8 flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> Back to sign in
          </Link>
        </div>
      </main>
      <AuthPanel />
    </div>
  );
}

