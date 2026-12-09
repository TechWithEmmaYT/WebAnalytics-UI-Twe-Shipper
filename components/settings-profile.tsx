"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { z } from "zod";
import {
  ArrowLeft,
  Bell,
  Check,
  CreditCard,
  KeyRound,
  Mail,
  MoreHorizontal,
  Plus,
  RotateCcw,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Trash2,
  Upload,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { ActionMenu, type ActionMenuItem } from "@/components/ui/twe-ui/action-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { SettingsLayout } from "@/components/settings/settings-shell";
import { account, workspace } from "@/lib/data/account";


interface Profile {
  name: string;
  username: string;
  title: string;
  bio: string;
}

interface EmailAddress {
  address: string;
  isPrimary?: boolean;
  isVerified: boolean;
}

const DEFAULT_PROFILE: Profile = {
  name: "Ama Owusu",
  username: "ama",
  title: "Founder, Northwind",
  bio: "Building Northwind, a booking app for small clinics. Based in Accra, usually online 9 to 6 GMT.",
};

const DEFAULT_EMAILS: EmailAddress[] = [
  { address: "ama@northwind.app", isPrimary: true, isVerified: true },
  { address: "ama.owusu@gmail.com", isVerified: true },
  { address: "a.owusu@proton.me", isVerified: false },
];

const BIO_LIMIT = 160;

const profileSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  username: z.string().min(3, "Use at least 3 characters."),
  title: z.string().trim().max(60, "Keep it under 60 characters."),
  bio: z.string().max(BIO_LIMIT),
});

const newEmailSchema = z.email("Enter a valid email address.");

type ProfileErrors = Partial<Record<keyof Profile, string[]>>;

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

export default function ProfileSettings() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<string | null>(account.user.photoSrc);
  const [saved, setSaved] = useState(DEFAULT_PROFILE);
  const [draft, setDraft] = useState(DEFAULT_PROFILE);
  const [emails, setEmails] = useState(DEFAULT_EMAILS);
  const [newEmail, setNewEmail] = useState("");
  const [newEmailError, setNewEmailError] = useState("");
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [notice, setNotice] = useNotice();

  const isDirty = (Object.keys(draft) as (keyof Profile)[]).some((key) => draft[key] !== saved[key]);
  const initials = draft.name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const update = (key: keyof Profile) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value =
      key === "username" ? event.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, "") : event.target.value;
    setDraft((current) => ({ ...current, [key]: key === "bio" ? value.slice(0, BIO_LIMIT) : value }));
  };

  const onPhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setPhoto(URL.createObjectURL(file));
    setNotice("Photo updated");
    event.target.value = "";
  };

  const onSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = profileSchema.safeParse(draft);
    if (!result.success) return setErrors(z.flattenError(result.error).fieldErrors);
    setErrors({});
    setSaved(draft);
    setNotice("Profile saved");
  };

  const onAddEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = newEmailSchema.safeParse(newEmail.trim().toLowerCase());
    if (!result.success) return setNewEmailError(result.error.issues[0].message);
    const address = result.data;
    if (emails.some((email) => email.address === address)) return setNewEmailError("You already added this address.");
    setNewEmailError("");
    setEmails((current) => [...current, { address, isVerified: false }]);
    setNewEmail("");
    setNotice(`Verification email sent to ${address}`);
  };

  const emailActions = (email: EmailAddress): ActionMenuItem[] => [
    {
      label: "Make primary",
      icon: Star,
      disabled: email.isPrimary || !email.isVerified,
      onSelect: () => {
        setEmails((current) => current.map((item) => ({ ...item, isPrimary: item.address === email.address })));
        setNotice(`${email.address} is now your primary email`);
      },
    },
    {
      label: "Resend verification",
      icon: Mail,
      disabled: email.isVerified,
      onSelect: () => setNotice(`Verification email sent to ${email.address}`),
    },
    { type: "separator" },
    {
      label: "Remove",
      icon: Trash2,
      destructive: true,
      disabled: email.isPrimary,
      onSelect: () => {
        setEmails((current) => current.filter((item) => item.address !== email.address));
        setNotice(`${email.address} removed`);
      },
    },
  ];

  return (
    <SettingsLayout active="profile">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          How you appear to people in {workspace.name} and in the emails we send for you.
        </p>
      </div>

      <SettingsCard
        title="Photo"
        description="Shown next to your comments, in mentions and on the members page."
        footer={
          <p className="text-xs text-muted-foreground">JPG, PNG or GIF, up to 2 MB. A square photo works best.</p>
        }
      >
        <div className="flex items-center gap-4">
          <Avatar className="size-16 ring-1 ring-border">
            {photo && <AvatarImage src={photo} alt={draft.name} className="object-cover" />}
            <AvatarFallback className="text-lg">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex flex-wrap gap-2">
            <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/gif" hidden onChange={onPhoto} />
            <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              <Upload /> Upload photo
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={!photo}
              onClick={() => {
                setPhoto(null);
                setNotice("Photo removed");
              }}
            >
              Remove
            </Button>
          </div>
        </div>
      </SettingsCard>

      <form onSubmit={onSave}>
        <SettingsCard
          title="Personal details"
          description="Your name and username are visible to everyone in the workspace."
          footer={
            <>
              <p className="text-xs text-muted-foreground">
                {isDirty ? "You have unsaved changes." : "Your username is used in mentions, like @" + saved.username}
              </p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={!isDirty}
                  onClick={() => {
                    setDraft(saved);
                    setErrors({});
                  }}
                >
                  <RotateCcw /> Reset
                </Button>
                <Button type="submit" size="sm" disabled={!isDirty}>
                  Save changes
                </Button>
              </div>
            </>
          }
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="profile-name">Full name</FieldLabel>
              <Input
                id="profile-name"
                value={draft.name}
                onChange={update("name")}
                autoComplete="name"
                aria-invalid={!!errors.name}
              />
              <FieldError>{errors.name?.[0]}</FieldError>
            </Field>
            <Field data-invalid={!!errors.username}>
              <FieldLabel htmlFor="profile-username">Username</FieldLabel>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-muted-foreground">
                  @
                </span>
                <Input
                  id="profile-username"
                  value={draft.username}
                  onChange={update("username")}
                  autoComplete="username"
                  aria-invalid={!!errors.username}
                  className="pl-7"
                />
              </div>
              <FieldError>{errors.username?.[0]}</FieldError>
            </Field>
            <Field data-invalid={!!errors.title} className="sm:col-span-2">
              <FieldLabel htmlFor="profile-title">Job title</FieldLabel>
              <Input
                id="profile-title"
                value={draft.title}
                onChange={update("title")}
                placeholder="What you do at Northwind"
                aria-invalid={!!errors.title}
              />
              <FieldError>{errors.title?.[0]}</FieldError>
            </Field>
            <Field className="sm:col-span-2">
              <div className="flex items-center justify-between">
                <FieldLabel htmlFor="profile-bio">Bio</FieldLabel>
                <span
                  className={cn(
                    "text-xs tabular-nums text-muted-foreground",
                    draft.bio.length >= BIO_LIMIT && "text-amber-600 dark:text-amber-400",
                  )}
                >
                  {draft.bio.length}/{BIO_LIMIT}
                </span>
              </div>
              <Textarea id="profile-bio" rows={3} value={draft.bio} onChange={update("bio")} className="resize-none" />
            </Field>
          </div>
        </SettingsCard>
      </form>

      <SettingsCard
        title="Email addresses"
        description="Sign in with any verified address. We send notifications to your primary one."
        footer={
          <form noValidate onSubmit={onAddEmail} className="w-full">
            <Field data-invalid={!!newEmailError}>
              <FieldLabel htmlFor="profile-new-email" className="sr-only">
                Add an email address
              </FieldLabel>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  id="profile-new-email"
                  type="email"
                  value={newEmail}
                  onChange={(event) => setNewEmail(event.target.value)}
                  placeholder="name@company.com"
                  aria-invalid={!!newEmailError}
                  className="bg-background sm:max-w-xs"
                />
                <Button type="submit" variant="outline" size="sm" className="h-9">
                  <Plus /> Add email
                </Button>
              </div>
              <FieldError>{newEmailError}</FieldError>
            </Field>
          </form>
        }
      >
        <ul className="-my-3 divide-y">
          <AnimatePresence initial={false}>
            {emails.map((email) => (
              <motion.li
                key={email.address}
                layout
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-3 py-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                    <Mail className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{email.address}</p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {email.isPrimary && <Badge variant="secondary">Primary</Badge>}
                      {email.isVerified ? (
                        <Badge
                          variant="outline"
                          className="border-emerald-500/30 text-emerald-700 dark:text-emerald-400"
                        >
                          <Check /> Verified
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="border-amber-500/30 text-amber-700 dark:text-amber-400">
                          Waiting for verification
                        </Badge>
                      )}
                    </div>
                  </div>
                  <ActionMenu label={`Actions for ${email.address}`} items={emailActions(email)}>
                    {(trigger) => (
                      <Button {...trigger} variant="ghost" size="icon" className="size-8 text-muted-foreground">
                        <MoreHorizontal />
                      </Button>
                    )}
                  </ActionMenu>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </SettingsCard>

      <SettingsCard
        title="Delete account"
        description="Removes your profile, comments and personal settings from every workspace. Workspaces you own must be transferred first."
        className="border-destructive/30"
        footer={
          isConfirmingDelete ? (
            <>
              <p className="text-sm font-medium text-destructive">This can't be undone. Delete your account?</p>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => setIsConfirmingDelete(false)}>
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => {
                    setIsConfirmingDelete(false);
                    setNotice("We've emailed you a link to confirm the deletion");
                  }}
                >
                  Delete permanently
                </Button>
              </div>
            </>
          ) : (
            <>
              <p className="text-xs text-muted-foreground">We'll email you a link to confirm.</p>
              <Button variant="destructive" size="sm" onClick={() => setIsConfirmingDelete(true)}>
                Delete account
              </Button>
            </>
          )
        }
      />

      <NoticeToast message={notice} />
    </SettingsLayout>
  );
}
