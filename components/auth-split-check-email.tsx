"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Inbox } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import { AuthPanel } from "@/components/auth/auth-panel";

const RESEND_SECONDS = 30;

const DEFAULT_HOME_HREF = "/";
const DEFAULT_SIGN_IN_HREF = "/sign-in";
const DEFAULT_EMAIL = "you@example.com";
const DEFAULT_MAIL_APPS = [
  { name: "Gmail", href: "https://mail.google.com", logo: "https://cdn.svglogos.dev/logos/google-gmail.svg" },
  {
    name: "Outlook",
    href: "https://outlook.live.com",
    logo: "https://www.google.com/s2/favicons?domain=outlook.live.com&sz=64",
  },
];

export default function CheckEmail() {
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (secondsLeft === 0) return;
    const timer = window.setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  return (
    <div className="grid min-h-svh w-full bg-background lg:grid-cols-2">
      <main className="flex flex-col px-6 py-8 sm:px-10">
        <Logo href={DEFAULT_HOME_HREF} />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <span className="grid size-11 place-items-center rounded-2xl border bg-muted/50 text-primary shadow-xs">
            <Inbox className="size-5" />
          </span>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">Check your inbox</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            If an account exists for <span className="font-medium text-foreground">{DEFAULT_EMAIL}</span>, a reset link
            is on its way. It expires in 30 minutes.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-2">
            {DEFAULT_MAIL_APPS.map((app) => (
              <a
                key={app.name}
                href={app.href}
                target="_blank"
                rel="noreferrer"
                className={cn(buttonVariants({ variant: "outline" }), "h-10 rounded-xl")}
              >
                <img src={app.logo} alt="" width={16} height={16} className="size-4" />
                Open {app.name}
              </a>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border bg-muted/40 p-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Nothing yet?</p>
            <p className="mt-1">Check your spam folder, or make sure you used the email you signed up with.</p>
            <button
              type="button"
              disabled={secondsLeft > 0}
              onClick={() => setSecondsLeft(RESEND_SECONDS)}
              className="mt-3 font-medium text-foreground tabular-nums underline-offset-4 hover:underline disabled:text-muted-foreground disabled:no-underline"
            >
              {secondsLeft > 0 ? `Resend link in ${secondsLeft}s` : "Resend link"}
            </button>
          </div>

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

