"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy, UserPlus } from "lucide-react";
import { useDashboard } from "@/components/app/dashboard-context";
import { PageHeader } from "@/components/app/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const DEFAULT_SHARE_BASE = "https://stats.northwind.app/share/";
const DEFAULT_EXCLUDED_PATHS = ["/admin/*", "/preview/*"];

const DEFAULT_MEMBERS = [
  {
    name: "Ama Owusu",
    email: "ama@northwind.app",
    role: "Owner",
    photoSrc: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=96&h=96&fit=crop&q=70",
  },
  {
    name: "Daniel Reyes",
    email: "daniel@northwind.app",
    role: "Viewer",
    photoSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&q=70",
  },
];

function SettingsCard({
  title,
  description,
  action,
  className,
  children,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section className={cn("rounded-xl border bg-card shadow-xs", className)}>
      <div className="flex items-start justify-between gap-6 p-5 sm:p-6">
        <div>
          <h2 className="font-semibold tracking-tight">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        {action}
      </div>
      {children && <div className="border-t px-5 py-5 sm:px-6">{children}</div>}
    </section>
  );
}

export default function AnalyticsSettings() {
  const { site } = useDashboard();
  const [isPublic, setIsPublic] = useState(true);
  const [isIgnoringMe, setIsIgnoringMe] = useState(true);
  const [isCopied, setIsCopied] = useState(false);
  const publicUrl = `${DEFAULT_SHARE_BASE}${site.domain}`;

  const copyLink = () => {
    void navigator.clipboard?.writeText(publicUrl);
    setIsCopied(true);
    window.setTimeout(() => setIsCopied(false), 1600);
  };

  return (
    <>

      <main className="mx-auto grid max-w-3xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
        <PageHeader eyebrow={site.domain} title="Site settings" description="Sharing, access, tracking rules and the danger zone." />
        <SettingsCard
          title="Public dashboard"
          description="Anyone with the link sees your stats. Nobody can change anything."
          action={<Switch checked={isPublic} onCheckedChange={setIsPublic} aria-label="Make the dashboard public" />}
        >
          <div className={cn("flex gap-2 transition-opacity", !isPublic && "pointer-events-none opacity-50")}>
            <Input readOnly value={publicUrl} aria-label="Public link" className="font-mono text-[13px]" />
            <Button variant="outline" onClick={copyLink} disabled={!isPublic} className="w-24 shrink-0">
              {isCopied ? <Check /> : <Copy />}
              {isCopied ? "Copied" : "Copy"}
            </Button>
          </div>
        </SettingsCard>

        <SettingsCard
          title="People with access"
          description="Teammates see every site in this workspace."
          action={
            <Button size="sm" variant="outline">
              <UserPlus />
              Invite
            </Button>
          }
        >
          <ul className="-my-2 divide-y">
            {DEFAULT_MEMBERS.map((member) => (
              <li key={member.email} className="flex items-center gap-3 py-3">
                <Avatar className="size-8">
                  <AvatarImage src={member.photoSrc} alt="" />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{member.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">{member.email}</span>
                </span>
                <Badge variant="secondary">{member.role}</Badge>
              </li>
            ))}
          </ul>
        </SettingsCard>

        <SettingsCard title="Tracking" description="Keep your own visits and test pages out of the numbers.">
          <div className="grid gap-5">
            <div className="flex items-start justify-between gap-6">
              <Label htmlFor="exclude-me" className="grid gap-1 font-normal">
                <span className="font-medium">Ignore my visits</span>
                <span className="text-sm text-muted-foreground">
                  Sets a cookie in this browser so you are never counted.
                </span>
              </Label>
              <Switch id="exclude-me" checked={isIgnoringMe} onCheckedChange={setIsIgnoringMe} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="excluded-paths">Pages to skip</Label>
              <Textarea
                id="excluded-paths"
                rows={3}
                defaultValue={DEFAULT_EXCLUDED_PATHS.join("\n")}
                className="font-mono text-[13px]"
              />
              <p className="text-xs text-muted-foreground">One path per line. Use * for anything, like /admin/*.</p>
            </div>
          </div>
        </SettingsCard>

        <SettingsCard
          title="Delete this site"
          description="Removes every pageview and goal for this site. You can't undo it."
          className="border-destructive/30"
          action={
            <Button variant="destructive" size="sm">
              Delete site
            </Button>
          }
        />
      </main>
    </>
  );
}
