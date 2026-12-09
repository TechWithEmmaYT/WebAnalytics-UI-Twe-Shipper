import { LogoMark } from "@/components/brand/logo";
import { PaymentFeed } from "@/components/app/payment-feed";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authQuote, authStats } from "@/lib/data/live-feed";
import { site } from "@/lib/site";

export function AuthPanel() {
  return (
    <aside className="dark relative hidden overflow-hidden border-l bg-background p-10 text-foreground lg:flex lg:flex-col lg:justify-between">
      <div
        aria-hidden
        className="absolute inset-0 [background-image:linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)]"
      />

      <div className="relative flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <LogoMark /> {site.name}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">{site.version}</span>
      </div>

      <div className="relative grid gap-10">
        <PaymentFeed className="max-w-md" />
        <figure className="max-w-md">
          <blockquote className="text-lg font-medium leading-snug tracking-tight text-balance">
            &ldquo;{authQuote.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarImage src={authQuote.photoSrc} alt="" />
              <AvatarFallback>{authQuote.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>
              <span className="block text-sm font-semibold">{authQuote.name}</span>
              <span className="block font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
                {authQuote.role}
              </span>
            </span>
          </figcaption>
        </figure>
      </div>

      <dl className="relative grid grid-cols-3 border-t border-dashed pt-6">
        {authStats.map((stat) => (
          <div key={stat.label}>
            <dd className="text-xl font-semibold tabular-nums">{stat.value}</dd>
            <dt className="mt-0.5 font-mono text-[10.5px] text-muted-foreground uppercase tracking-[0.08em]">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>
    </aside>
  );
}
