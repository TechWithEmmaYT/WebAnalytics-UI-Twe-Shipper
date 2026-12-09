"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  CreditCard,
  KeyRound,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Settings,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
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

type Permission = "full" | "read" | "restricted";

interface ApiKey {
  id: string;
  name: string;
  suffix: string;
  permission: Permission;
  createdBy: { name: string; photo: string };
  created: string;
  lastUsed: string;
  expires: string;
}


const KEY_PREFIX = "nw_live_";
const PHOTO = (id: string) => `https://images.unsplash.com/${id}?w=64&h=64&fit=crop&q=70`;

const DEFAULT_PERMISSIONS: { value: Permission; label: string; description: string }[] = [
  { value: "full", label: "Full access", description: "Read and write everything this workspace can." },
  { value: "read", label: "Read only", description: "Fetch issues, projects and members. No changes." },
  { value: "restricted", label: "Restricted", description: "Only issues and comments, read and write." },
];

const DEFAULT_EXPIRY = [
  { value: "30", label: "In 30 days" },
  { value: "90", label: "In 90 days" },
  { value: "365", label: "In 1 year" },
  { value: "never", label: "Never" },
];

const DEFAULT_KEYS: ApiKey[] = [
  {
    id: "key_01",
    name: "Production backend",
    suffix: "7f3a",
    permission: "full",
    createdBy: { name: "Ama Owusu", photo: PHOTO("photo-1531123897727-8f129e1688ce") },
    created: "12 Aug 2026",
    lastUsed: "2 min ago",
    expires: "Never",
  },
  {
    id: "key_02",
    name: "Zapier sync",
    suffix: "c91e",
    permission: "restricted",
    createdBy: { name: "Marcus Chen", photo: PHOTO("photo-1500648767791-00dcc994a43e") },
    created: "3 Oct 2026",
    lastUsed: "1 hour ago",
    expires: "3 Oct 2027",
  },
  {
    id: "key_03",
    name: "Metabase dashboards",
    suffix: "04bd",
    permission: "read",
    createdBy: { name: "Lena Fischer", photo: PHOTO("photo-1494790108377-be9c29b29330") },
    created: "21 Nov 2026",
    lastUsed: "Yesterday",
    expires: "19 Feb 2027",
  },
  {
    id: "key_04",
    name: "Old CI runner",
    suffix: "a6f2",
    permission: "full",
    createdBy: { name: "Tunde Bakare", photo: PHOTO("photo-1506794778202-cad84cf45f1d") },
    created: "2 Feb 2026",
    lastUsed: "4 months ago",
    expires: "Never",
  },
];

const PERMISSION_STYLES: Record<Permission, string> = {
  full: "border-amber-500/30 text-amber-700 dark:text-amber-400",
  read: "border-sky-500/30 text-sky-700 dark:text-sky-400",
  restricted: "border-border text-muted-foreground",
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

function createSecret() {
  const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return KEY_PREFIX + Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join("");
}

function onPermissionKeyDown(
  event: KeyboardEvent<HTMLDivElement>,
  value: Permission,
  onChange: (value: Permission) => void,
) {
  if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key)) return;
  event.preventDefault();
  const index = DEFAULT_PERMISSIONS.findIndex((option) => option.value === value);
  const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
  const next = (index + step + DEFAULT_PERMISSIONS.length) % DEFAULT_PERMISSIONS.length;
  onChange(DEFAULT_PERMISSIONS[next].value);
  event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus();
}

function CopyButton({ value, label, onCopied }: { value: string; label: string; onCopied?: () => void }) {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const timer = window.setTimeout(() => setIsCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [isCopied]);

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-label={label}
      onClick={() => {
        navigator.clipboard?.writeText(value);
        setIsCopied(true);
        onCopied?.();
      }}
    >
      {isCopied ? <Check className="text-emerald-500" /> : <Copy />}
      {isCopied ? "Copied" : "Copy"}
    </Button>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor?: string; children: ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}

export default function ApiKeysSettings() {
  const [keys, setKeys] = useState(DEFAULT_KEYS);
  const [isCreating, setIsCreating] = useState(false);
  const [name, setName] = useState("");
  const [permission, setPermission] = useState<Permission>("read");
  const [expiry, setExpiry] = useState("90");
  const [secret, setSecret] = useState<{ name: string; value: string } | null>(null);
  const [notice, setNotice] = useNotice();

  const resetForm = () => {
    setIsCreating(false);
    setName("");
    setPermission("read");
    setExpiry("90");
  };

  const onCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return;
    const value = createSecret();
    setKeys((list) => [
      {
        id: `key_${Date.now()}`,
        name: name.trim(),
        suffix: value.slice(-4),
        permission,
        createdBy: { name: account.user.name, photo: account.user.photoSrc },
        created: "Just now",
        lastUsed: "Never used",
        expires: DEFAULT_EXPIRY.find((option) => option.value === expiry)?.label ?? "Never",
      },
      ...list,
    ]);
    setSecret({ name: name.trim(), value });
    resetForm();
  };

  const keyActions = (key: ApiKey): ActionMenuItem[] => [
    {
      label: "Copy key ID",
      icon: Copy,
      onSelect: () => {
        navigator.clipboard?.writeText(key.id);
        setNotice(`Copied ${key.id}`);
      },
    },
    {
      label: "Roll key",
      icon: RefreshCw,
      description: "The old key keeps working for 24 hours",
      onSelect: () => {
        const value = createSecret();
        setKeys((list) => list.map((item) => (item.id === key.id ? { ...item, suffix: value.slice(-4) } : item)));
        setSecret({ name: key.name, value });
      },
    },
    { type: "separator" },
    {
      label: "Revoke",
      icon: Trash2,
      destructive: true,
      onSelect: () => {
        setKeys((list) => list.filter((item) => item.id !== key.id));
        setNotice(`${key.name} revoked. Requests with it now fail.`);
      },
    },
  ];

  return (
    <SettingsLayout active="api-keys">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">API keys</h1>
          <p className="mt-1 text-sm text-muted-foreground">Let your own code and other tools talk to Northwind.</p>
        </div>
        <Button onClick={() => setIsCreating(true)} disabled={isCreating}>
          <Plus /> Create key
        </Button>
      </div>

      <AnimatePresence initial={false} mode="popLayout">
        {secret && (
          <motion.section
            key="secret"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 sm:p-6"
            aria-live="polite"
          >
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <KeyRound className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-semibold">Save your key for {secret.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  This is the only time you'll see it. Store it in a secrets manager, not in your code.
                </p>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <code className="min-w-0 flex-1 truncate rounded-md border bg-background px-3 py-2 font-mono text-sm">
                    {secret.value}
                  </code>
                  <CopyButton value={secret.value} label="Copy secret key" />
                </div>
                <Button variant="ghost" size="sm" className="mt-3 -ml-3" onClick={() => setSecret(null)}>
                  I've saved it
                </Button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {isCreating && (
          <motion.form
            key="create"
            onSubmit={onCreate}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <SettingsCard
              title="New API key"
              description="Give it a name you'll recognise later, like the app or server that uses it."
              footer={
                <>
                  <p className="text-xs text-muted-foreground">You can change permissions later.</p>
                  <div className="flex gap-2">
                    <Button type="button" variant="ghost" size="sm" onClick={resetForm}>
                      Cancel
                    </Button>
                    <Button type="submit" size="sm" disabled={!name.trim()}>
                      Create key
                    </Button>
                  </div>
                </>
              }
            >
              <div className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_12rem]">
                  <Field label="Name" htmlFor="key-name">
                    <Input
                      id="key-name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Billing worker"
                      autoFocus
                    />
                  </Field>
                  <Field label="Expires" htmlFor="key-expiry">
                    <div className="relative">
                      <select
                        id="key-expiry"
                        value={expiry}
                        onChange={(event) => setExpiry(event.target.value)}
                        className="h-9 w-full appearance-none rounded-md border border-input bg-transparent pr-9 pl-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30 [&>option]:bg-popover [&>option]:text-popover-foreground"
                      >
                        {DEFAULT_EXPIRY.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    </div>
                  </Field>
                </div>
                <div className="grid gap-2">
                  <p className="text-sm font-medium" id="key-permission-label">
                    Permissions
                  </p>
                  <div
                    role="radiogroup"
                    aria-labelledby="key-permission-label"
                    onKeyDown={(event) => onPermissionKeyDown(event, permission, setPermission)}
                    className="grid gap-2 sm:grid-cols-3"
                  >
                    {DEFAULT_PERMISSIONS.map((option) => {
                      const isActive = option.value === permission;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => setPermission(option.value)}
                          className={cn(
                            "rounded-xl border p-3 text-left outline-none transition-[border-color,box-shadow] hover:border-foreground/20 focus-visible:ring-[3px] focus-visible:ring-ring/50",
                            isActive && "border-primary ring-1 ring-primary hover:border-primary",
                          )}
                        >
                          <span className="flex items-center justify-between gap-2 text-sm font-medium">
                            {option.label}
                            <span
                              className={cn(
                                "grid size-4 place-items-center rounded-full border",
                                isActive && "border-primary bg-primary text-primary-foreground",
                              )}
                            >
                              {isActive && <Check className="size-3" strokeWidth={3} />}
                            </span>
                          </span>
                          <span className="mt-1 block text-xs text-muted-foreground">{option.description}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </SettingsCard>
          </motion.form>
        )}
      </AnimatePresence>

      <section className="overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xs">
        <div className="flex items-center justify-between gap-3 p-5 sm:p-6">
          <div>
            <h2 className="font-semibold">Secret keys</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {keys.length} {keys.length === 1 ? "key" : "keys"} in {workspace.name}
            </p>
          </div>
        </div>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[44rem] text-sm">
            <thead>
              <tr className="border-y bg-muted/40 text-left text-xs text-muted-foreground">
                <th className="px-5 py-2 font-medium sm:px-6">Name</th>
                <th className="px-3 py-2 font-medium">Key</th>
                <th className="px-3 py-2 font-medium">Permissions</th>
                <th className="px-3 py-2 font-medium">Last used</th>
                <th className="px-3 py-2 font-medium">Expires</th>
                <th className="w-14 px-5 py-2 sm:px-6">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <AnimatePresence initial={false}>
                {keys.map((key) => (
                  <motion.tr
                    key={key.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="px-5 py-3 sm:px-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-7">
                          <AvatarImage src={key.createdBy.photo} alt="" className="object-cover" />
                          <AvatarFallback className="text-xs">{key.createdBy.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate font-medium">{key.name}</p>
                          <p className="truncate text-xs text-muted-foreground">
                            {key.createdBy.name} · {key.created}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs whitespace-nowrap">
                        {KEY_PREFIX}…{key.suffix}
                      </code>
                    </td>
                    <td className="px-3 py-3">
                      <Badge variant="outline" className={PERMISSION_STYLES[key.permission]}>
                        {DEFAULT_PERMISSIONS.find((option) => option.value === key.permission)?.label}
                      </Badge>
                    </td>
                    <td
                      className={cn(
                        "px-3 py-3 whitespace-nowrap text-muted-foreground",
                        key.lastUsed.includes("months") && "text-amber-600 dark:text-amber-400",
                      )}
                    >
                      {key.lastUsed}
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap text-muted-foreground">{key.expires}</td>
                    <td className="px-5 py-3 text-right sm:px-6">
                      <ActionMenu label={`Actions for ${key.name}`} items={keyActions(key)}>
                        {(trigger) => (
                          <Button {...trigger} variant="ghost" size="icon" className="size-8 text-muted-foreground">
                            <MoreHorizontal />
                          </Button>
                        )}
                      </ActionMenu>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        {keys.length === 0 && (
          <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
            <KeyRound className="size-6 text-muted-foreground" />
            <p className="font-medium">No API keys yet</p>
            <p className="text-sm text-muted-foreground">Create one to start calling the API.</p>
          </div>
        )}
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex gap-3 rounded-2xl border bg-card p-5 shadow-xs">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-500" />
          <div>
            <p className="text-sm font-medium">Keep keys secret</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Never ship them in browser or mobile code. Revoke a key straight away if it leaks.
            </p>
          </div>
        </div>
        <Link
          href="#"
          className="group flex gap-3 rounded-2xl border bg-card p-5 shadow-xs transition-colors hover:bg-muted/40"
        >
          <BookOpen className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="flex items-center gap-1 text-sm font-medium">
              API reference
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Endpoints, webhooks and limits. 600 requests a minute per key.
            </p>
          </div>
        </Link>
      </div>

      <NoticeToast message={notice} />
    </SettingsLayout>
  );
}
