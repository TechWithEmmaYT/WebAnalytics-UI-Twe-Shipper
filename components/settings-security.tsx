"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Bell,
  Check,
  Copy,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  Fingerprint,
  KeyRound,
  Laptop,
  LogOut,
  MessageSquareText,
  Monitor,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Star,
  Trash2,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { ActionMenu, type ActionMenuItem } from "@/components/ui/twe-ui/action-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { SettingsLayout } from "@/components/settings/settings-shell";
import { account, workspace } from "@/lib/data/account";

interface Passkey {
  id: string;
  name: string;
  lastUsed: string;
}

interface Session {
  id: string;
  device: string;
  icon: LucideIcon;
  location: string;
  ip: string;
  lastActive: string;
  isCurrent?: boolean;
  isNewLocation?: boolean;
}

const DEFAULT_PASSWORD_CHANGED = "Last changed on 14 Sep 2026";

const DEFAULT_AUTHENTICATOR = { app: "Google Authenticator", added: "Added 2 Mar 2026" };

const DEFAULT_PASSKEYS: Passkey[] = [
  { id: "pk_1", name: "MacBook Pro · Touch ID", lastUsed: "Used today" },
  { id: "pk_2", name: "iPhone 16 Pro · Face ID", lastUsed: "Used 3 days ago" },
];

const DEFAULT_BACKUP_CODES = [
  "7KQ2-M9XD",
  "R4TB-8WLC",
  "P6NZ-3HVA",
  "J2YF-Q7ES",
  "D9GM-5KRU",
  "W3CX-6TPB",
  "H8LV-2NQJ",
  "B5SE-9MYK",
];

const DEFAULT_SESSIONS: Session[] = [
  {
    id: "ses_1",
    device: "Chrome on macOS",
    icon: Laptop,
    location: "Lagos, Nigeria",
    ip: "203.0.113.24",
    lastActive: "Active now",
    isCurrent: true,
  },
  {
    id: "ses_2",
    device: "Northwind for iPhone",
    icon: Smartphone,
    location: "Lagos, Nigeria",
    ip: "203.0.113.91",
    lastActive: "2 hours ago",
  },
  {
    id: "ses_3",
    device: "Safari on macOS",
    icon: Laptop,
    location: "Berlin, Germany",
    ip: "198.51.100.7",
    lastActive: "3 days ago",
    isNewLocation: true,
  },
  {
    id: "ses_4",
    device: "Edge on Windows",
    icon: Monitor,
    location: "London, United Kingdom",
    ip: "192.0.2.144",
    lastActive: "2 weeks ago",
  },
];

const STRENGTH_LABELS = ["Too short", "Weak", "Fair", "Good", "Strong"];
const STRENGTH_COLORS = ["bg-muted", "bg-rose-500", "bg-amber-500", "bg-sky-500", "bg-emerald-500"];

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

function passwordStrength(password: string) {
  if (password.length < 8) return 0;
  const checks = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((pattern) => pattern.test(password)).length;
  return Math.min(4, Math.max(1, checks - (password.length < 12 ? 1 : 0)));
}

function PasswordInput({
  id,
  value,
  autoComplete,
  onChange,
}: {
  id: string;
  value: string;
  autoComplete: string;
  onChange: (value: string) => void;
}) {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div className="relative">
      <Input
        id={id}
        type={isVisible ? "text" : "password"}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className="pr-10"
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={isVisible ? "Hide password" : "Show password"}
        onClick={() => setIsVisible((visible) => !visible)}
        className="absolute top-1/2 right-1 size-7 -translate-y-1/2 text-muted-foreground"
      >
        {isVisible ? <EyeOff /> : <Eye />}
      </Button>
    </div>
  );
}

function MethodRow({
  icon: Icon,
  title,
  badge,
  description,
  action,
  children,
}: {
  icon: LucideIcon;
  title: string;
  badge?: ReactNode;
  description: string;
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <div className="flex items-start gap-3.5">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border bg-background shadow-xs">
          <Icon className="size-5 text-muted-foreground" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
            {title}
            {badge}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        </div>
        {action}
      </div>
      {children}
    </li>
  );
}

export default function SecuritySettings() {
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [passwordChanged, setPasswordChanged] = useState(DEFAULT_PASSWORD_CHANGED);
  const [passkeys, setPasskeys] = useState(DEFAULT_PASSKEYS);
  const [showCodes, setShowCodes] = useState(false);
  const [sessions, setSessions] = useState(DEFAULT_SESSIONS);
  const [notice, setNotice] = useNotice();

  const strength = passwordStrength(next);
  const canUpdate = current.length > 0 && strength >= 2 && next === confirm;

  const onChangePassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canUpdate) return;
    setIsChangingPassword(false);
    setCurrent("");
    setNext("");
    setConfirm("");
    setPasswordChanged("Last changed just now");
    setNotice("Password updated. Other devices were signed out.");
  };

  const authenticatorActions: ActionMenuItem[] = [
    { label: "Default method", icon: Star, checked: true },
    { label: "Set up again", icon: RefreshCw, onSelect: () => setNotice("Scan the new QR code to finish") },
    { type: "separator" },
    { label: "Remove", icon: Trash2, destructive: true, onSelect: () => setNotice("Add another method first") },
  ];

  const signOut = (session: Session) => {
    setSessions((list) => list.filter((item) => item.id !== session.id));
    setNotice(`Signed out of ${session.device}`);
  };

  return (
    <SettingsLayout active="security">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Security</h1>
        <p className="mt-1 text-sm text-muted-foreground">Keep your account safe and see where you're signed in.</p>
      </div>

      <SettingsCard
        title="Password"
        description={passwordChanged}
        footer={
          !isChangingPassword && (
            <>
              <p className="text-xs text-muted-foreground">Changing it signs you out everywhere else.</p>
              <Button variant="outline" size="sm" onClick={() => setIsChangingPassword(true)}>
                Change password
              </Button>
            </>
          )
        }
      >
        <AnimatePresence initial={false}>
          {isChangingPassword && (
            <motion.form
              onSubmit={onChangePassword}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="grid max-w-md gap-4 p-0.5">
                <div className="grid gap-2">
                  <Label htmlFor="password-current">Current password</Label>
                  <PasswordInput
                    id="password-current"
                    value={current}
                    autoComplete="current-password"
                    onChange={setCurrent}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password-new">New password</Label>
                  <PasswordInput id="password-new" value={next} autoComplete="new-password" onChange={setNext} />
                  <div className="flex items-center gap-3" aria-live="polite">
                    <div className="grid flex-1 grid-cols-4 gap-1">
                      {[1, 2, 3, 4].map((level) => (
                        <span
                          key={level}
                          className={cn(
                            "h-1 rounded-full transition-colors",
                            strength >= level ? STRENGTH_COLORS[strength] : "bg-muted",
                          )}
                        />
                      ))}
                    </div>
                    <span className="w-16 text-right text-xs text-muted-foreground">
                      {next ? STRENGTH_LABELS[strength] : "8+ chars"}
                    </span>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password-confirm">Confirm new password</Label>
                  <PasswordInput
                    id="password-confirm"
                    value={confirm}
                    autoComplete="new-password"
                    onChange={setConfirm}
                  />
                  {confirm && confirm !== next && <p className="text-xs text-destructive">Passwords don't match.</p>}
                </div>
                <div className="flex gap-2">
                  <Button type="submit" size="sm" disabled={!canUpdate}>
                    Update password
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={() => setIsChangingPassword(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </SettingsCard>

      <SettingsCard title="Two-step verification" description="Ask for a second step when you sign in on a new device.">
        <ul className="divide-y">
          <MethodRow
            icon={ShieldCheck}
            title="Authenticator app"
            badge={
              <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 dark:text-emerald-400">
                <Check /> Default
              </Badge>
            }
            description={`${DEFAULT_AUTHENTICATOR.app} · ${DEFAULT_AUTHENTICATOR.added}`}
            action={
              <ActionMenu label="Authenticator app actions" items={authenticatorActions}>
                {(trigger) => (
                  <Button {...trigger} variant="ghost" size="icon" className="size-8 text-muted-foreground">
                    <MoreHorizontal />
                  </Button>
                )}
              </ActionMenu>
            }
          />
          <MethodRow
            icon={Fingerprint}
            title="Passkeys"
            description="Sign in with your fingerprint, face or screen lock."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setPasskeys((list) => [
                    ...list,
                    { id: `pk_${Date.now()}`, name: "YubiKey 5C NFC", lastUsed: "Added just now" },
                  ]);
                  setNotice("Passkey added");
                }}
              >
                <Plus /> Add
              </Button>
            }
          >
            <ul className="mt-3 ml-[3.375rem] flex flex-col gap-2">
              <AnimatePresence initial={false}>
                {passkeys.map((passkey) => (
                  <motion.li
                    key={passkey.id}
                    layout
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="flex items-center justify-between gap-3 rounded-lg border bg-muted/30 py-2 pr-1.5 pl-3"
                  >
                    <div className="min-w-0 text-sm">
                      <p className="truncate font-medium">{passkey.name}</p>
                      <p className="text-xs text-muted-foreground">{passkey.lastUsed}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove ${passkey.name}`}
                      onClick={() => {
                        setPasskeys((list) => list.filter((item) => item.id !== passkey.id));
                        setNotice(`${passkey.name} removed`);
                      }}
                      className="size-8 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 />
                    </Button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </MethodRow>
          <MethodRow
            icon={KeyRound}
            title="Backup codes"
            badge={<Badge variant="secondary">{DEFAULT_BACKUP_CODES.length} of 10 left</Badge>}
            description="One-time codes for when you can't reach your phone."
            action={
              <Button variant="outline" size="sm" aria-expanded={showCodes} onClick={() => setShowCodes((v) => !v)}>
                {showCodes ? "Hide codes" : "Show codes"}
              </Button>
            }
          >
            <AnimatePresence initial={false}>
              {showCodes && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 rounded-xl border bg-muted/30 p-4 sm:ml-[3.375rem]">
                    <ol className="grid grid-cols-2 gap-x-6 gap-y-2 font-mono text-sm tabular-nums sm:grid-cols-4">
                      {DEFAULT_BACKUP_CODES.map((code) => (
                        <li key={code}>{code}</li>
                      ))}
                    </ol>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          navigator.clipboard?.writeText(DEFAULT_BACKUP_CODES.join("\n"));
                          setNotice("Backup codes copied");
                        }}
                      >
                        <Copy /> Copy
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setNotice("northwind-backup-codes.txt downloaded")}
                      >
                        <Download /> Download
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setNotice("New codes created. Old codes no longer work.")}
                      >
                        <RefreshCw /> Get new codes
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </MethodRow>
          <MethodRow
            icon={MessageSquareText}
            title="Text message"
            description="Not set up. Less secure than an app or passkey."
            action={
              <Button variant="ghost" size="sm" onClick={() => setNotice("We sent a code to your phone")}>
                Set up
              </Button>
            }
          />
        </ul>
      </SettingsCard>

      <SettingsCard
        title="Where you're signed in"
        description="Sign out of any device you don't recognise, then change your password."
        footer={
          <>
            <p className="text-xs text-muted-foreground">
              {sessions.length} active {sessions.length === 1 ? "session" : "sessions"}
            </p>
            <Button
              variant="outline"
              size="sm"
              disabled={sessions.length <= 1}
              onClick={() => {
                setSessions((list) => list.filter((item) => item.isCurrent));
                setNotice("Signed out of all other devices");
              }}
            >
              <LogOut /> Sign out of other devices
            </Button>
          </>
        }
      >
        <ul className="-my-3 divide-y">
          <AnimatePresence initial={false}>
            {sessions.map((session) => (
              <motion.li key={session.id} layout exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                <div className="flex items-center gap-3.5 py-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
                    <session.icon className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                      {session.device}
                      {session.isCurrent && (
                        <Badge
                          variant="outline"
                          className="border-emerald-500/30 text-emerald-700 dark:text-emerald-400"
                        >
                          This device
                        </Badge>
                      )}
                      {session.isNewLocation && (
                        <Badge variant="outline" className="border-amber-500/30 text-amber-700 dark:text-amber-400">
                          New location
                        </Badge>
                      )}
                    </p>
                    <p className="mt-0.5 truncate text-sm text-muted-foreground">
                      {session.location} · {session.ip} · {session.lastActive}
                    </p>
                  </div>
                  {!session.isCurrent && (
                    <Button variant="ghost" size="sm" onClick={() => signOut(session)}>
                      Sign out
                    </Button>
                  )}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </SettingsCard>

      <NoticeToast message={notice} />
    </SettingsLayout>
  );
}
