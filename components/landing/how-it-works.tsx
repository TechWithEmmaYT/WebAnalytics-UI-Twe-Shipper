import StepsFeatures from "@/components/features-steps";
import { Switch } from "@/components/ui/switch";
import { routes } from "@/lib/routes";
import { features, hero, howItWorks } from "./data";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function SnippetVisual() {
  return (
    <pre className="overflow-x-auto rounded-md border bg-background p-3 font-mono text-[11px] leading-relaxed">
      <code>{howItWorks.steps[0].snippet}</code>
    </pre>
  );
}

function ProvidersVisual() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-md border bg-border">
      {features.providers.map((provider, index) => (
        <li key={provider} className="flex items-center justify-between bg-background px-3 py-2 text-[13px]">
          <span className="font-medium">{provider}</span>
          <Switch defaultChecked={index === 0} aria-label={`Connect ${provider}`} />
        </li>
      ))}
    </ul>
  );
}

function SourcesVisual() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-md border bg-border">
      {hero.sources.slice(0, 4).map((source) => (
        <li key={source.name} className="flex items-center justify-between bg-background px-3 py-2 text-[13px]">
          <span className="truncate font-mono text-[12px]">{source.name}</span>
          <span className="font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {money.format(source.revenue)}
          </span>
        </li>
      ))}
    </ul>
  );
}

const VISUALS = [<SnippetVisual key="snippet" />, <ProvidersVisual key="providers" />, <SourcesVisual key="sources" />];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-14 border-b">
      <div className="mx-auto max-w-6xl border-x">
        <StepsFeatures
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          description={howItWorks.description}
          cta={howItWorks.cta}
          href={routes.signUp}
          steps={howItWorks.steps.map((step, index) => ({
            title: step.title,
            description: step.description,
            visual: VISUALS[index],
          }))}
          className="bg-transparent"
        />
      </div>
    </section>
  );
}
