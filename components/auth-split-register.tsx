"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { GitHubIcon } from "@/components/ui/twe-ui/brand-icons";
import { PasswordStrength, isStrongPassword } from "@/components/ui/twe-ui/password-strength";
import { Logo } from "@/components/brand/logo";
import { AuthPanel } from "@/components/auth/auth-panel";
import { useRouter } from "next/navigation";
import { routes } from "@/lib/routes";

const DEFAULT_HOME_HREF = "/";
const DEFAULT_SIGN_IN_HREF = "/sign-in";

const registerSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name."),
  lastName: z.string().trim().min(1, "Enter your last name."),
  email: z.email("Enter a valid work email."),
  password: z.string().refine(isStrongPassword, "Meet every password requirement."),
});

type RegisterErrors = Partial<Record<keyof z.infer<typeof registerSchema>, string[]>>;

export default function Register() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = registerSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    setErrors(result.success ? {} : z.flattenError(result.error).fieldErrors);
    if (result.success) router.push(routes.verifyEmail);
  }

  return (
    <div className="grid min-h-svh w-full bg-background lg:grid-cols-2">
      <main className="flex flex-col px-6 py-8 sm:px-10">
        <Logo href={DEFAULT_HOME_HREF} />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">Free for 14 days. No credit card needed.</p>
          <div className="mt-8 grid grid-cols-2 gap-2">
            <Button variant="outline" className="h-10 rounded-xl">
              <GoogleIcon /> Google
            </Button>
            <Button variant="outline" className="h-10 rounded-xl">
              <GitHubIcon /> GitHub
            </Button>
          </div>
          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
          </div>
          <form className="grid gap-4" noValidate onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-3">
              <Field data-invalid={!!errors.firstName}>
                <FieldLabel htmlFor="split-register-first">First name</FieldLabel>
                <Input
                  id="split-register-first"
                  name="firstName"
                  autoComplete="given-name"
                  placeholder="Ada"
                  aria-invalid={!!errors.firstName}
                  className="h-10 rounded-xl"
                />
                <FieldError>{errors.firstName?.[0]}</FieldError>
              </Field>
              <Field data-invalid={!!errors.lastName}>
                <FieldLabel htmlFor="split-register-last">Last name</FieldLabel>
                <Input
                  id="split-register-last"
                  name="lastName"
                  autoComplete="family-name"
                  placeholder="Lovelace"
                  aria-invalid={!!errors.lastName}
                  className="h-10 rounded-xl"
                />
                <FieldError>{errors.lastName?.[0]}</FieldError>
              </Field>
            </div>
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="split-register-email">Work email</FieldLabel>
              <Input
                id="split-register-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                aria-invalid={!!errors.email}
                className="h-10 rounded-xl"
              />
              <FieldError>{errors.email?.[0]}</FieldError>
            </Field>
            <Field data-invalid={!!errors.password}>
              <FieldLabel htmlFor="split-register-password">Password</FieldLabel>
              <InputGroup className="h-10 rounded-xl">
                <InputGroupInput
                  id="split-register-password"
                  name="password"
                  type={isVisible ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 12 characters"
                  autoComplete="new-password"
                  aria-describedby="split-register-password-description"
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
              {password && <PasswordStrength id="split-register-password-description" value={password} />}
              <FieldError>{errors.password?.[0]}</FieldError>
            </Field>
            <Button type="submit" className="mt-2 h-10 rounded-xl">
              Create account <ArrowRight />
            </Button>
          </form>
          <p className="mt-8 text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href={DEFAULT_SIGN_IN_HREF} className="font-medium text-foreground underline-offset-4 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </main>
      <AuthPanel />
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}
