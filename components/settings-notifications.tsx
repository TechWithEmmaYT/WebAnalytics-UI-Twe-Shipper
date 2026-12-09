"use client";

import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Bell,
  BellRing,
  Check,
  ChevronDown,
  CreditCard,
  KeyRound,
  Lock,
  Mail,
  Moon,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { SettingsLayout } from "@/components/settings/settings-shell";
import { account, workspace } from "@/lib/data/account";

type Channel = "email" | "push" | "slack";

interface NotificationEvent {
  id: string;
  title: string;
  description: string;
  channels: Record<Channel, boolean>;
  isRequired?: boolean;
}

interface EventGroup {
  label: string;
  events: NotificationEvent[];
}

interface NotificationPrefs {
  enabled: Record<Channel, boolean>;
  events: Record<string, Record<Channel, boolean>>;
  quietHours: boolean;
  quietFrom: string;
  quietTo: string;
  quietDays: string[];
  digest: string;
}

const SLACK_LOGO = "https://cdn.svglogos.dev/logos/slack-icon.svg";

const DEFAULT_CHANNELS: { value: Channel; label: string; detail: string; icon?: LucideIcon; logoSrc?: string }[] = [
  { value: "email", label: "Email", detail: "ama@northwind.app", icon: Mail },
  { value: "push", label: "Push", detail: "Chrome on MacBook Pro and the iPhone app", icon: BellRing },
  { value: "slack", label: "Slack", detail: "Direct messages from @northwind-bot", logoSrc: SLACK_LOGO },
];

const DEFAULT_GROUPS: EventGroup[] = [
  {
    label: "Issues and projects",
    events: [
      {
        id: "mentions",
        title: "Mentions",
        description: "Someone @mentions you in an issue, comment or doc.",
        channels: { email: true, push: true, slack: true },
      },
      {
        id: "assigned",
        title: "Assigned to you",
        description: "An issue is assigned to you or you're added as a reviewer.",
        channels: { email: true, push: true, slack: false },
      },
      {
        id: "comments",
        title: "Comments",
        description: "New comments on issues you created or follow.",
        channels: { email: false, push: true, slack: false },
      },
      {
        id: "status",
        title: "Status changes",
        description: "Issues you created move to Done, Canceled or back to Todo.",
        channels: { email: false, push: false, slack: true },
      },
      {
        id: "due",
        title: "Due date reminders",
        description: "A day before an issue assigned to you is due.",
        channels: { email: true, push: true, slack: false },
      },
    ],
  },
  {
    label: "Workspace",
    events: [
      {
        id: "joins",
        title: "New members",
        description: "Someone accepts an invite or joins with your email domain.",
        channels: { email: false, push: false, slack: true },
      },
      {
        id: "billing",
        title: "Billing",
        description: "Invoices, failed payments and plan changes.",
        channels: { email: true, push: false, slack: false },
      },
      {
        id: "security",
        title: "Security alerts",
        description: "New sign-ins, password changes and two-step changes.",
        channels: { email: true, push: true, slack: false },
        isRequired: true,
      },
    ],
  },
];

const DEFAULT_TIMES = Array.from({ length: 24 }, (_, hour) => {
  const value = `${String(hour).padStart(2, "0")}:00`;
  return { value, label: value };
});

const DEFAULT_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const DEFAULT_DIGESTS = [
  { value: "off", label: "Off" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
];

const DEFAULT_SETTINGS: NotificationPrefs = {
  enabled: { email: true, push: true, slack: true },
  events: Object.fromEntries(
    DEFAULT_GROUPS.flatMap((group) => group.events).map((event) => [event.id, event.channels]),
  ),
  quietHours: true,
  quietFrom: "20:00",
  quietTo: "08:00",
  quietDays: ["Sat", "Sun"],
  digest: "weekly",
};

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

function TimeSelect({ id, value, onChange }: { id: string; value: string; onChange: (value: string) => void }) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-28 appearance-none rounded-md border border-input bg-transparent pr-8 pl-3 text-sm tabular-nums shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30 [&>option]:bg-popover [&>option]:text-popover-foreground"
      >
        {DEFAULT_TIMES.map((time) => (
          <option key={time.value} value={time.value}>
            {time.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

function ChannelIcon({ channel }: { channel: (typeof DEFAULT_CHANNELS)[number] }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl border bg-background shadow-xs">
      {channel.logoSrc ? (
        <img src={channel.logoSrc} alt="" width={20} height={20} className="size-5" />
      ) : (
        channel.icon && <channel.icon className="size-5 text-muted-foreground" />
      )}
    </span>
  );
}

function onDigestKeyDown(event: KeyboardEvent<HTMLDivElement>, value: string, onChange: (value: string) => void) {
  if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key)) return;
  event.preventDefault();
  const index = DEFAULT_DIGESTS.findIndex((option) => option.value === value);
  const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
  const next = (index + step + DEFAULT_DIGESTS.length) % DEFAULT_DIGESTS.length;
  onChange(DEFAULT_DIGESTS[next].value);
  event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus();
}

function MatrixRow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-[minmax(0,1fr)_repeat(3,2.75rem)] items-center gap-x-1 sm:grid-cols-[minmax(0,1fr)_repeat(3,4.5rem)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export default function NotificationSettings() {
  const [saved, setSaved] = useState(DEFAULT_SETTINGS);
  const [draft, setDraft] = useState(DEFAULT_SETTINGS);
  const [notice, setNotice] = useNotice();

  const isDirty = JSON.stringify(draft) !== JSON.stringify(saved);

  const toggleEvent = (id: string, channel: Channel, checked: boolean) =>
    setDraft((current) => ({
      ...current,
      events: { ...current.events, [id]: { ...current.events[id], [channel]: checked } },
    }));

  const toggleDay = (day: string) =>
    setDraft((current) => ({
      ...current,
      quietDays: current.quietDays.includes(day)
        ? current.quietDays.filter((item) => item !== day)
        : [...current.quietDays, day],
    }));

  return (
    <SettingsLayout active="notifications">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Notifications</h1>
        <p className="mt-1 text-sm text-muted-foreground">Choose what reaches you, and where.</p>
      </div>

      <SettingsCard title="Where we reach you" description="Turn a channel off to pause everything sent there.">
        <ul className="divide-y">
          {DEFAULT_CHANNELS.map((channel) => (
            <li key={channel.value} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
              <ChannelIcon channel={channel} />
              <div className="min-w-0 flex-1">
                <Label htmlFor={`channel-${channel.value}`} className="font-medium">
                  {channel.label}
                </Label>
                <p className="truncate text-sm text-muted-foreground">{channel.detail}</p>
              </div>
              <Switch
                id={`channel-${channel.value}`}
                checked={draft.enabled[channel.value]}
                onCheckedChange={(checked) =>
                  setDraft((current) => ({ ...current, enabled: { ...current.enabled, [channel.value]: checked } }))
                }
              />
            </li>
          ))}
        </ul>
      </SettingsCard>

      <section className="overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xs">
        <div className="p-5 pb-0 sm:p-6 sm:pb-0">
          <h2 className="font-semibold">Activity</h2>
          <p className="mt-1 text-sm text-muted-foreground">Pick a channel for each kind of update.</p>
        </div>
        {DEFAULT_GROUPS.map((group) => (
          <div key={group.label} role="group" aria-label={group.label} className="mt-5">
            <MatrixRow className="border-y bg-muted/40 px-5 py-2 text-xs font-medium text-muted-foreground sm:px-6">
              <span>{group.label}</span>
              {DEFAULT_CHANNELS.map((channel) => (
                <span key={channel.value} className={cn("text-center", !draft.enabled[channel.value] && "opacity-50")}>
                  {channel.label}
                </span>
              ))}
            </MatrixRow>
            <ul className="divide-y">
              {group.events.map((event) => (
                <li key={event.id}>
                  <MatrixRow className="px-5 py-3.5 sm:px-6">
                    <div className="min-w-0 pr-2">
                      <p className="flex items-center gap-2 text-sm font-medium">
                        {event.title}
                        {event.isRequired && (
                          <Badge variant="secondary" className="gap-1 font-normal">
                            <Lock /> Required
                          </Badge>
                        )}
                      </p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{event.description}</p>
                    </div>
                    {DEFAULT_CHANNELS.map((channel) => {
                      const isLocked = event.isRequired && channel.value === "email";
                      return (
                        <div key={channel.value} className="flex justify-center">
                          <Checkbox
                            checked={isLocked || draft.events[event.id][channel.value]}
                            disabled={isLocked || !draft.enabled[channel.value]}
                            onCheckedChange={(checked) => toggleEvent(event.id, channel.value, checked === true)}
                            aria-label={`${event.title} by ${channel.label}`}
                          />
                        </div>
                      );
                    })}
                  </MatrixRow>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <SettingsCard
        title="Quiet hours"
        description="Push and Slack notifications wait until quiet hours end. Email still arrives."
      >
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="quiet-hours" className="flex items-center gap-2 font-medium">
            <Moon className="size-4 text-muted-foreground" /> Pause notifications on a schedule
          </Label>
          <Switch
            id="quiet-hours"
            checked={draft.quietHours}
            onCheckedChange={(checked) => setDraft((current) => ({ ...current, quietHours: checked }))}
          />
        </div>
        <AnimatePresence initial={false}>
          {draft.quietHours && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-5 flex flex-col gap-5 rounded-xl border bg-muted/30 p-4">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <Label htmlFor="quiet-from">From</Label>
                  <TimeSelect
                    id="quiet-from"
                    value={draft.quietFrom}
                    onChange={(value) => setDraft((current) => ({ ...current, quietFrom: value }))}
                  />
                  <Label htmlFor="quiet-to">to</Label>
                  <TimeSelect
                    id="quiet-to"
                    value={draft.quietTo}
                    onChange={(value) => setDraft((current) => ({ ...current, quietTo: value }))}
                  />
                  <span className="text-muted-foreground">West Africa Time</span>
                </div>
                <div>
                  <p className="text-sm font-medium" id="quiet-days-label">
                    All day on
                  </p>
                  <div role="group" aria-labelledby="quiet-days-label" className="mt-2 flex flex-wrap gap-1.5">
                    {DEFAULT_DAYS.map((day) => {
                      const isOn = draft.quietDays.includes(day);
                      return (
                        <Button
                          key={day}
                          type="button"
                          size="sm"
                          variant={isOn ? "default" : "outline"}
                          aria-pressed={isOn}
                          onClick={() => toggleDay(day)}
                          className="w-12"
                        >
                          {day}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SettingsCard>

      <SettingsCard title="Email digest" description="A summary of what you missed, sent at 08:00 your time.">
        <div
          role="radiogroup"
          aria-label="Email digest"
          onKeyDown={(event) =>
            onDigestKeyDown(event, draft.digest, (value) => setDraft((current) => ({ ...current, digest: value })))
          }
          className="inline-flex rounded-lg border bg-muted/50 p-0.5"
        >
          {DEFAULT_DIGESTS.map((option) => {
            const isActive = option.value === draft.digest;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setDraft((current) => ({ ...current, digest: option.value }))}
                className={cn(
                  "h-8 rounded-md px-4 text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  isActive && "bg-background font-medium text-foreground shadow-xs",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </SettingsCard>

      <div className="h-16" aria-hidden />

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-6 md:pl-[calc(var(--sidebar-width)+1rem)]">
        <AnimatePresence>
          {isDirty && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ type: "spring", stiffness: 460, damping: 34 }}
              className="pointer-events-auto flex w-full max-w-xl items-center justify-between gap-3 rounded-2xl border bg-popover p-2 pl-4 text-popover-foreground shadow-lg"
            >
              <p className="text-sm font-medium">You have unsaved changes</p>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => setDraft(saved)}>
                  Discard
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    setSaved(draft);
                    setNotice("Notification settings saved");
                  }}
                >
                  Save changes
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <NoticeToast message={notice} />
    </SettingsLayout>
  );
}
