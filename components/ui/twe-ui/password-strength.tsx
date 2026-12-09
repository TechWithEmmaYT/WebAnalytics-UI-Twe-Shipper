"use client";

import { useMemo, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type StrengthLevel = "veryWeak" | "weak" | "soso" | "good" | "strong";
type BarsNumber = 3 | 4 | 5;

interface PasswordRequirement {
  regex: RegExp;
  text: string;
}

const DEFAULT_PASSWORD_REQUIREMENTS: PasswordRequirement[] = [
  { regex: /.{12,}/, text: "At least 12 characters" },
  { regex: /[A-Z]/, text: "At least one uppercase letter" },
  { regex: /[a-z]/, text: "At least one lowercase letter" },
  { regex: /[0-9]/, text: "At least one number" },
  { regex: /[^A-Za-z0-9]/, text: "At least one special character" },
];

const DEFAULT_LEVEL_LABELS: Record<StrengthLevel, string> = {
  veryWeak: "Very weak",
  weak: "Weak",
  soso: "Mid",
  good: "Good",
  strong: "Strong",
};

const LEVEL_COLORS: Record<StrengthLevel, { bar: string; text: string }> = {
  veryWeak: { bar: "bg-muted-foreground/40", text: "text-muted-foreground" },
  weak: { bar: "bg-red-500", text: "text-red-500" },
  soso: { bar: "bg-orange-400", text: "text-orange-500 dark:text-orange-400" },
  good: { bar: "bg-lime-500", text: "text-lime-600 dark:text-lime-500" },
  strong: { bar: "bg-green-500", text: "text-green-600 dark:text-green-500" },
};

const ACTIVE_BARS: Record<StrengthLevel, Record<BarsNumber, number>> = {
  veryWeak: { 3: 0, 4: 0, 5: 1 },
  weak: { 3: 1, 4: 1, 5: 2 },
  soso: { 3: 2, 4: 2, 5: 3 },
  good: { 3: 2, 4: 3, 5: 4 },
  strong: { 3: 3, 4: 4, 5: 5 },
};

function containsEmail(password: string, email: string) {
  const username = email.toLowerCase().split("@")[0] ?? "";
  if (username.length < 4) return false;
  const lowerPassword = password.toLowerCase();
  for (let length = 4; length <= username.length; length++) {
    for (let start = 0; start <= username.length - length; start++) {
      if (lowerPassword.includes(username.slice(start, start + length))) return true;
    }
  }
  return false;
}

function containsForbiddenWord(password: string, forbiddenWords: string[]) {
  const lowerPassword = password.toLowerCase();
  return forbiddenWords.some((word) => lowerPassword.includes(word.toLowerCase()));
}

const checkStrength = (password: string, requirements = DEFAULT_PASSWORD_REQUIREMENTS) =>
  requirements.map((requirement) => ({ met: requirement.regex.test(password), text: requirement.text }));

const isStrongPassword = (password: string, requirements = DEFAULT_PASSWORD_REQUIREMENTS) =>
  checkStrength(password, requirements).every((requirement) => requirement.met);

function scoreToLevel(score: number, barsNumber: BarsNumber): StrengthLevel {
  if (barsNumber === 5) {
    if (score <= 1) return "veryWeak";
    if (score === 2) return "weak";
    if (score === 3) return "soso";
    if (score === 4) return "good";
    return "strong";
  }
  if (barsNumber === 4) {
    if (score <= 1) return "weak";
    if (score === 2) return "soso";
    if (score <= 4) return "good";
    return "strong";
  }
  if (score <= 2) return "weak";
  if (score <= 4) return "soso";
  return "strong";
}

interface PasswordStrengthOptions {
  requirements?: PasswordRequirement[];
  barsNumber?: BarsNumber;
  email?: string;
  forbiddenWords?: string[];
}

function usePasswordStrength(
  password: string,
  { requirements = DEFAULT_PASSWORD_REQUIREMENTS, barsNumber = 5, email, forbiddenWords }: PasswordStrengthOptions = {},
) {
  return useMemo(() => {
    const rules = checkStrength(password, requirements);
    if (email) rules.push({ met: !containsEmail(password, email), text: "Must not contain your email" });
    if (forbiddenWords?.length) {
      rules.push({ met: !containsForbiddenWord(password, forbiddenWords), text: "Must not contain forbidden words" });
    }

    const passed = rules.filter((rule) => rule.met);
    const failed = rules.filter((rule) => !rule.met);
    let score = password ? Math.round((passed.length / rules.length) * 5) : 0;
    if (email && containsEmail(password, email)) score = Math.max(0, score - 2);
    if (forbiddenWords?.length && containsForbiddenWord(password, forbiddenWords)) score = Math.max(0, score - 2);

    const level = scoreToLevel(score, barsNumber);
    return { score, level, activeBars: ACTIVE_BARS[level][barsNumber], passed, failed };
  }, [password, requirements, barsNumber, email, forbiddenWords]);
}

interface PasswordStrengthProps extends ComponentProps<"div">, PasswordStrengthOptions {
  value: string;
  maxRules?: number;
  title?: string;
  strengthLabel?: string;
  levelLabels?: Record<StrengthLevel, string>;
  barClassName?: string;
}

function PasswordStrength({
  value,
  requirements = DEFAULT_PASSWORD_REQUIREMENTS,
  barsNumber = 5,
  maxRules = 2,
  email,
  forbiddenWords,
  title = "Your password must include",
  strengthLabel = "Password strength",
  levelLabels = DEFAULT_LEVEL_LABELS,
  barClassName,
  id,
  className,
  ...props
}: PasswordStrengthProps) {
  const { level, activeBars, passed, failed } = usePasswordStrength(value, {
    requirements,
    barsNumber,
    email,
    forbiddenWords,
  });
  const colors = LEVEL_COLORS[level];
  const displayRules = [...failed, ...passed].slice(0, maxRules);

  if (!value) return null;

  const meter = (
    <div className="grid gap-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-muted-foreground">{strengthLabel}</span>
        <span id={id} aria-live="polite" className={cn("font-medium", colors.text)}>
          {levelLabels[level]}
        </span>
      </div>
      <div
        role="meter"
        aria-label={strengthLabel}
        aria-valuemin={0}
        aria-valuemax={barsNumber}
        aria-valuenow={activeBars}
        aria-valuetext={levelLabels[level]}
        className={cn("flex gap-1", barClassName)}
      >
        {Array.from({ length: barsNumber }, (_, index) => (
          <span
            key={index}
            className={cn(
              "h-[3.5px] flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none",
              index < activeBars ? colors.bar : "bg-border",
            )}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div data-slot="password-strength" className={cn("w-full", className)} {...props}>
      {maxRules > 0 && displayRules.length > 0 ? (
        <div className="grid gap-2 rounded-lg bg-muted/60 p-3">
          <p className="text-sm font-medium text-foreground/80">{title}</p>
          <ul className="grid gap-1">
            {displayRules.map((rule) => (
              <li key={rule.text} className="flex items-center gap-2.5 text-sm text-foreground">
                {rule.met ? (
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                    className="size-4 shrink-0 text-primary"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground"
                  >
                    <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                  </svg>
                )}
                {rule.text}
                <span className="sr-only">{rule.met ? ", done" : ", missing"}</span>
              </li>
            ))}
          </ul>
          <div className="pt-1.5 pb-1">{meter}</div>
        </div>
      ) : (
        meter
      )}
    </div>
  );
}

export { PasswordStrength, DEFAULT_PASSWORD_REQUIREMENTS, checkStrength, isStrongPassword, usePasswordStrength };
export type { PasswordRequirement, PasswordStrengthProps, StrengthLevel };
