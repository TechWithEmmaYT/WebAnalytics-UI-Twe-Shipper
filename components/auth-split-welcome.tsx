import Link from "next/link";
import { ArrowRight, CircleCheck, Code2, CreditCard, Globe } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import { AuthPanel } from "@/components/auth/auth-panel";

const DEFAULT_HOME_HREF = "/";
const DEFAULT_CONTINUE_HREF = "/sites/new";
const DEFAULT_NAME = "Ama";

const DEFAULT_NEXT_STEPS = [
  { icon: Globe, title: "Add your website", description: "Just the domain. Subdomains are counted together." },
  { icon: Code2, title: "Paste one script tag", description: "Under 1 KB, no cookies. The first visit shows up in seconds." },
  { icon: CreditCard, title: "Connect Stripe or Polar", description: "Every payment gets credited to the visit that earned it." },
]

export default function Welcome() {
  return (
    <div className="grid min-h-svh w-full bg-background lg:grid-cols-2">
      <main className="flex flex-col px-6 py-8 sm:px-10">
        <Logo href={DEFAULT_HOME_HREF} />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <span className="grid size-11 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <CircleCheck className="size-5" />
          </span>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">You're in, {DEFAULT_NAME}</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Your email is verified and your account is ready. Three steps and you will see your first visitor.
          </p>

          <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl border bg-border">
            {DEFAULT_NEXT_STEPS.map((step, index) => (
              <li key={step.title} className="flex items-start gap-3 bg-card p-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border bg-muted/50 text-muted-foreground">
                  <step.icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium">
                    <span className="mr-1.5 text-muted-foreground tabular-nums">{index + 1}.</span>
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <Link href={DEFAULT_CONTINUE_HREF} className={cn(buttonVariants(), "mt-8 h-10 w-full rounded-xl")}>
            Add your website <ArrowRight />
          </Link>
        </div>
      </main>
      <AuthPanel />
    </div>
  );
}

