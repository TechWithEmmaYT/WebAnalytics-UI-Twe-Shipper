"use client";

import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Bell,
  Check,
  ChevronDown,
  CreditCard,
  KeyRound,
  Laptop,
  Moon,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { SettingsLayout } from "@/components/settings/settings-shell";
import { account, workspace } from "@/lib/data/account";

type ThemeValue = "light" | "dark" | "system";

interface Option<T extends string = string> {
  value: T;
  label: string;
}

const DEFAULT_THEMES: (Option<ThemeValue> & { icon: LucideIcon })[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Laptop },
];

const DEFAULT_LANGUAGES: Option[] = [
  { value: "en-US", label: "English (US)" },
  { value: "en-GB", label: "English (UK)" },
  { value: "fr-FR", label: "Français" },
  { value: "de-DE", label: "Deutsch" },
  { value: "es-ES", label: "Español" },
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "ja-JP", label: "日本語" },
];

const DEFAULT_TIME_ZONES: Option[] = [
  { value: "America/Los_Angeles", label: "(GMT−08:00) Pacific Time, Los Angeles" },
  { value: "America/New_York", label: "(GMT−05:00) Eastern Time, New York" },
  { value: "Europe/London", label: "(GMT+00:00) London" },
  { value: "Africa/Lagos", label: "(GMT+01:00) West Africa Time, Lagos" },
  { value: "Europe/Berlin", label: "(GMT+01:00) Central European Time, Berlin" },
  { value: "Asia/Dubai", label: "(GMT+04:00) Gulf Time, Dubai" },
  { value: "Asia/Kolkata", label: "(GMT+05:30) India Time, Mumbai" },
  { value: "Asia/Tokyo", label: "(GMT+09:00) Japan Time, Tokyo" },
];

const DEFAULT_DATE_FORMATS: Option[] = [
  { value: "d-mmm-yyyy", label: "14 Dec 2026" },
  { value: "mmm-d-yyyy", label: "Dec 14, 2026" },
  { value: "dd/mm/yyyy", label: "14/12/2026" },
  { value: "mm/dd/yyyy", label: "12/14/2026" },
  { value: "yyyy-mm-dd", label: "2026-12-14 (ISO 8601)" },
];

const DEFAULT_TIME_FORMATS: Option[] = [
  { value: "12h", label: "1:30 PM" },
  { value: "24h", label: "13:30" },
];

const DEFAULT_WEEK_STARTS: Option[] = [
  { value: "monday", label: "Monday" },
  { value: "sunday", label: "Sunday" },
  { value: "saturday", label: "Saturday" },
];

const DEFAULT_ACCESSIBILITY = [
  {
    id: "reduce-motion",
    title: "Reduce motion",
    description: "Turn off animations and smooth scrolling.",
    isOn: false,
  },
  {
    id: "underline-links",
    title: "Underline links",
    description: "Make links stand out from the text around them.",
    isOn: true,
  },
  { id: "large-text", title: "Larger text", description: "Bump the base font size from 14 to 16 px.", isOn: false },
];

function useNotice() {
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2400);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return [notice, setNotice] as const;
}

function SettingsCard({
  title,
  description,
  footer,
  className,
  children,
}: {
  title: string;
  description?: string;
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section className={cn("overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xs", className)}>
      <div className="p-5 sm:p-6">
        <h2 className="font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        {children && <div className="mt-5 empty:mt-0">{children}</div>}
      </div>
      {footer && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/40 px-5 py-3 sm:px-6">
          {footer}
        </div>
      )}
    </section>
  );
}

function NoticeToast({ message }: { message: string | null }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center px-4">
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex items-center gap-2 rounded-full border bg-popover px-4 py-2 text-sm text-popover-foreground shadow-lg"
          >
            <Check className="size-4 text-emerald-500" /> {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function onRadioKeyDown<T extends string>(
  event: KeyboardEvent<HTMLElement>,
  options: Option<T>[],
  onChange: (value: T) => void,
) {
  const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
  if (!keys.includes(event.key)) return;
  event.preventDefault();
  const radios = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]'));
  const index = radios.indexOf(document.activeElement as HTMLElement);
  const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
  const next = (index + step + options.length) % options.length;
  radios[next]?.focus();
  onChange(options[next].value);
}

function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={(event) => onRadioKeyDown(event, options, onChange)}
      className="inline-flex w-full rounded-lg border bg-muted/50 p-0.5 sm:w-auto"
    >
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={cn(
              "h-8 flex-1 rounded-md px-3 text-sm whitespace-nowrap text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:flex-none",
              isActive && "bg-background font-medium text-foreground shadow-xs",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function NativeSelect({
  id,
  options,
  value,
  disabled,
  onChange,
}: {
  id: string;
  options: Option[];
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative w-full sm:w-80">
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-full appearance-none truncate rounded-md border border-input bg-transparent pr-9 pl-3 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 [&>option]:bg-popover [&>option]:text-popover-foreground"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

function ThemePreview({ theme }: { theme: ThemeValue }) {
  const renderWindow = (isDark: boolean) => (
    <div
      className={cn(
        "flex h-full gap-1.5 rounded-md border p-1.5",
        isDark ? "border-neutral-800 bg-neutral-950 text-neutral-100" : "border-neutral-200 bg-white text-neutral-900",
      )}
    >
      <div className={cn("w-1/4 rounded-sm", isDark ? "bg-neutral-900" : "bg-neutral-100")} />
      <div className="flex flex-1 flex-col justify-between p-0.5">
        <span className="text-base leading-none font-semibold">Aa</span>
        <span className="h-2 w-8 rounded-full bg-primary" />
      </div>
    </div>
  );

  if (theme !== "system") return <div className="h-20">{renderWindow(theme === "dark")}</div>;
  return (
    <div className="relative h-20">
      {renderWindow(false)}
      <div className="absolute inset-0 [clip-path:polygon(55%_0,100%_0,100%_100%,35%_100%)]">{renderWindow(true)}</div>
    </div>
  );
}

function Row({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <Label htmlFor={htmlFor} className="font-medium">
          {label}
        </Label>
        {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

export default function PreferencesSettings() {
  const [theme, setTheme] = useState<ThemeValue>("system");
  const [language, setLanguage] = useState("en-GB");
  const [useDeviceZone, setUseDeviceZone] = useState(true);
  const [timeZone, setTimeZone] = useState("Africa/Lagos");
  const [dateFormat, setDateFormat] = useState("d-mmm-yyyy");
  const [timeFormat, setTimeFormat] = useState("24h");
  const [weekStart, setWeekStart] = useState("monday");
  const [accessibility, setAccessibility] = useState(
    Object.fromEntries(DEFAULT_ACCESSIBILITY.map((item) => [item.id, item.isOn])),
  );
  const [notice, setNotice] = useNotice();

  const saveWith =
    <T,>(setter: (value: T) => void, message: string) =>
    (value: T) => {
      setter(value);
      setNotice(message);
    };

  return (
    <SettingsLayout active="preferences">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Preferences</h1>
          <p className="mt-1 text-sm text-muted-foreground">Make the app look and behave the way you like.</p>
        </div>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Check className="size-3.5 text-emerald-500" /> Changes save automatically
        </p>
      </div>

      <SettingsCard title="Theme" description="Pick a theme, or follow your device's light and dark setting.">
        <div
          role="radiogroup"
          aria-label="Theme"
          onKeyDown={(event) => onRadioKeyDown(event, DEFAULT_THEMES, saveWith(setTheme, "Theme updated"))}
          className="grid grid-cols-3 gap-3"
        >
          {DEFAULT_THEMES.map((option) => {
            const isActive = option.value === theme;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => saveWith(setTheme, "Theme updated")(option.value)}
                className={cn(
                  "group rounded-xl border p-2 text-left outline-none transition-[border-color,box-shadow] hover:border-foreground/20 focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  isActive && "border-primary ring-1 ring-primary hover:border-primary",
                )}
              >
                <ThemePreview theme={option.value} />
                <span className="mt-2.5 flex items-center justify-between gap-2 px-1 pb-0.5 text-sm font-medium">
                  <span className="flex items-center gap-2">
                    <option.icon className="size-4 text-muted-foreground" />
                    {option.label}
                  </span>
                  <span
                    className={cn(
                      "grid size-4 place-items-center rounded-full border transition-colors",
                      isActive && "border-primary bg-primary text-primary-foreground",
                    )}
                  >
                    {isActive && <Check className="size-3" strokeWidth={3} />}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </SettingsCard>

      <SettingsCard title="Language and region" description="Used for dates, times and numbers across the app.">
        <div className="divide-y">
          <Row label="Language" htmlFor="pref-language">
            <NativeSelect
              id="pref-language"
              options={DEFAULT_LANGUAGES}
              value={language}
              onChange={saveWith(setLanguage, "Language updated")}
            />
          </Row>
          <Row label="Time zone" htmlFor="pref-zone" hint="Due dates and reminders use this time zone.">
            <div className="flex flex-col gap-3 sm:items-end">
              <NativeSelect
                id="pref-zone"
                options={DEFAULT_TIME_ZONES}
                value={timeZone}
                disabled={useDeviceZone}
                onChange={saveWith(setTimeZone, "Time zone updated")}
              />
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <Switch checked={useDeviceZone} onCheckedChange={saveWith(setUseDeviceZone, "Time zone updated")} />
                Use my device's time zone
              </label>
            </div>
          </Row>
          <Row label="Date format" htmlFor="pref-date">
            <NativeSelect
              id="pref-date"
              options={DEFAULT_DATE_FORMATS}
              value={dateFormat}
              onChange={saveWith(setDateFormat, "Date format updated")}
            />
          </Row>
          <Row label="Time format">
            <Segmented
              label="Time format"
              options={DEFAULT_TIME_FORMATS}
              value={timeFormat}
              onChange={saveWith(setTimeFormat, "Time format updated")}
            />
          </Row>
          <Row label="First day of the week" hint="Calendars and weekly reports start on this day.">
            <Segmented
              label="First day of the week"
              options={DEFAULT_WEEK_STARTS}
              value={weekStart}
              onChange={saveWith(setWeekStart, "First day of the week updated")}
            />
          </Row>
        </div>
      </SettingsCard>

      <SettingsCard title="Accessibility">
        <ul className="divide-y">
          {DEFAULT_ACCESSIBILITY.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
              <div>
                <Label htmlFor={`pref-${item.id}`} className="font-medium">
                  {item.title}
                </Label>
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              </div>
              <Switch
                id={`pref-${item.id}`}
                checked={accessibility[item.id]}
                onCheckedChange={(checked) => {
                  setAccessibility((current) => ({ ...current, [item.id]: checked }));
                  setNotice(`${item.title} ${checked ? "on" : "off"}`);
                }}
              />
            </li>
          ))}
        </ul>
      </SettingsCard>

      <NoticeToast message={notice} />
    </SettingsLayout>
  );
}
