"use client";

import { useState, type FormEvent } from "react";
import { CircleDollarSign, FileText, MousePointerClick, Plus } from "lucide-react";
import { z } from "zod";
import { useDashboard } from "@/components/app/dashboard-context";
import { PageHeader } from "@/components/app/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SegmentedControl } from "@/components/ui/twe-ui/segmented-control";
import { funnels, goals as initialGoals, goalStats, type Goal, type GoalType } from "@/lib/data/goals";
import { cn } from "@/lib/utils";

const TYPE_ICON = { event: MousePointerClick, pageview: FileText, payment: CircleDollarSign } as const;
const TYPE_LABEL: Record<GoalType, string> = { event: "Event", pageview: "Page", payment: "Payment" };

const number = new Intl.NumberFormat("en-US");
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const goalSchema = z.object({
  name: z.string().trim().min(2, "Give the goal a name."),
  type: z.enum(["event", "pageview", "payment"]),
  match: z.string().trim().min(1, "Enter the event name or page path to count."),
});

type GoalErrors = Partial<Record<keyof z.infer<typeof goalSchema>, string[]>>;

function Change({ value, goodWhenDown = false }: { value: number; goodWhenDown?: boolean }) {
  const isGood = goodWhenDown ? value <= 0 : value >= 0;
  return (
    <span
      className={cn(
        "font-mono text-[11px] tabular-nums",
        isGood ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400",
      )}
    >
      {value > 0 ? "+" : ""}
      {value}%
    </span>
  );
}

function FunnelChart() {
  const [funnelId, setFunnelId] = useState(funnels[0].id);
  const funnel = funnels.find((item) => item.id === funnelId) ?? funnels[0];
  const first = funnel.steps[0].visitors;
  const last = funnel.steps[funnel.steps.length - 1].visitors;

  return (
    <Card className="gap-0 overflow-hidden p-0">
      <div className="flex flex-wrap items-start justify-between gap-4 px-5 pt-5 pb-4">
        <div>
          <h2 className="font-semibold tracking-tight">Funnel</h2>
          <p className="text-[13px] text-muted-foreground">
            <span className="font-medium text-foreground tabular-nums">{((last / first) * 100).toFixed(2)}%</span> of
            people finish every step
          </p>
        </div>
        <SegmentedControl
          aria-label="Funnel"
          size="sm"
          options={funnels.map((item) => ({ value: item.id, label: item.name }))}
          value={funnelId}
          onValueChange={setFunnelId}
        />
      </div>
      <ol className="border-t">
        {funnel.steps.map((step, index) => {
          const share = step.visitors / first;
          const previous = index > 0 ? funnel.steps[index - 1].visitors : step.visitors;
          const kept = step.visitors / previous;
          const isLast = index === funnel.steps.length - 1;
          return (
            <li
              key={step.label}
              className="grid grid-cols-[1.5rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-b border-dashed px-5 py-3 last:border-b-0 sm:grid-cols-[1.5rem_12rem_minmax(0,1fr)_7rem]"
            >
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium">{step.label}</p>
                <p className="truncate font-mono text-[11px] text-muted-foreground">{step.match}</p>
              </div>
              <div className="col-span-3 col-start-1 row-start-2 h-6 bg-muted sm:col-span-1 sm:col-start-3 sm:row-start-1">
                <div
                  className={cn("h-full", isLast ? "bg-emerald-500" : "bg-foreground/80")}
                  style={{ width: `${Math.max(share * 100, 0.6)}%` }}
                />
              </div>
              <div className="text-right">
                <p className="text-[13px] font-semibold tabular-nums">{number.format(step.visitors)}</p>
                <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  {index === 0 ? "100%" : `${(kept * 100).toFixed(1)}% kept`}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

function NewGoalSheet({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (goal: Goal) => void;
}) {
  const [type, setType] = useState<GoalType>("event");
  const [errors, setErrors] = useState<GoalErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = goalSchema.safeParse({ ...data, type });
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});
    onCreate({
      id: `g_${Date.now()}`,
      ...result.data,
      completions: 0,
      conversionRate: 0,
      change: 0,
      revenue: 0,
    });
    onOpenChange(false);
  }

  const matchLabel = type === "pageview" ? "Page path" : type === "payment" ? "Product or price ID" : "Event name";
  const matchPlaceholder = type === "pageview" ? "/thank-you" : type === "payment" ? "price_1PzL8kGrowth" : "signup";

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md">
        <form noValidate onSubmit={handleSubmit} className="flex h-full flex-col">
          <SheetHeader>
            <SheetTitle>New goal</SheetTitle>
            <SheetDescription>Count a custom event, a page view or a payment as a conversion.</SheetDescription>
          </SheetHeader>
          <div className="grid gap-5 px-4">
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="goal-name">Name</FieldLabel>
              <Input id="goal-name" name="name" placeholder="Signed up" aria-invalid={!!errors.name} />
              <FieldError>{errors.name?.[0]}</FieldError>
            </Field>
            <Field>
              <FieldLabel>Type</FieldLabel>
              <SegmentedControl
                aria-label="Goal type"
                options={[
                  { value: "event", label: "Event" },
                  { value: "pageview", label: "Page view" },
                  { value: "payment", label: "Payment" },
                ]}
                value={type}
                onValueChange={setType}
              />
            </Field>
            <Field data-invalid={!!errors.match}>
              <FieldLabel htmlFor="goal-match">{matchLabel}</FieldLabel>
              <Input
                id="goal-match"
                name="match"
                placeholder={matchPlaceholder}
                aria-invalid={!!errors.match}
                className="font-mono"
              />
              <FieldDescription>
                {type === "event" ? (
                  <>
                    Send it with <code className="font-mono text-foreground">plumbline(&quot;signup&quot;)</code> from
                    your site.
                  </>
                ) : type === "pageview" ? (
                  "Use * to match many pages, like /blog/*."
                ) : (
                  "Leave the product blank in Stripe to count every payment."
                )}
              </FieldDescription>
              <FieldError>{errors.match?.[0]}</FieldError>
            </Field>
          </div>
          <SheetFooter className="mt-auto">
            <Button type="submit">Create goal</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}

export default function AnalyticsGoals() {
  const { site, range } = useDashboard();
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [isCreating, setIsCreating] = useState(false);

  return (
    <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader
        eyebrow={site.domain}
        title="Goals and funnels"
        description={`What visitors do before they pay. ${range}.`}
        action={
          <Button size="sm" onClick={() => setIsCreating(true)}>
            <Plus /> New goal
          </Button>
        }
      />

      <Card className="gap-0 p-0">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {goalStats.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                "border-dashed px-5 py-4",
                index % 2 === 1 && "border-l",
                index > 1 && "border-t lg:border-t-0",
                index > 0 && "lg:border-l",
              )}
            >
              <dt className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">{stat.label}</dt>
              <dd className="mt-1.5 text-xl font-semibold tracking-tight tabular-nums">{stat.value}</dd>
              <dd className="mt-0.5">
                <Change value={stat.change} goodWhenDown={stat.goodWhenDown} />
              </dd>
            </div>
          ))}
        </dl>
      </Card>

      <FunnelChart />

      <Card className="gap-0 overflow-hidden p-0">
        <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4">
          <div>
            <h2 className="font-semibold tracking-tight">Goals</h2>
            <p className="text-[13px] text-muted-foreground">
              <span className="tabular-nums">{goals.length}</span> goals tracked on {site.domain}
            </p>
          </div>
        </div>
        <Table className="min-w-[680px]">
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">Goal</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Completions</TableHead>
              <TableHead className="text-right">Conv. rate</TableHead>
              <TableHead className="text-right">Change</TableHead>
              <TableHead className="pr-5 text-right">Revenue</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {goals.map((goal) => {
              const Icon = TYPE_ICON[goal.type];
              const isNew = goal.completions === 0;
              return (
                <TableRow key={goal.id}>
                  <TableCell className="pl-5">
                    <p className="font-medium">{goal.name}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">{goal.match}</p>
                  </TableCell>
                  <TableCell>
                    <Badge variant={goal.type === "payment" ? "success" : "outline"}>
                      <Icon />
                      {TYPE_LABEL[goal.type]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {isNew ? (
                      <Badge variant="warning" hasDot>
                        Waiting
                      </Badge>
                    ) : (
                      number.format(goal.completions)
                    )}
                  </TableCell>
                  <TableCell className="text-right">{isNew ? "–" : `${goal.conversionRate.toFixed(2)}%`}</TableCell>
                  <TableCell className="text-right">{isNew ? "–" : <Change value={goal.change} />}</TableCell>
                  <TableCell className="pr-5 text-right font-medium">
                    {goal.revenue ? money.format(goal.revenue) : <span className="text-muted-foreground">–</span>}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>

      <NewGoalSheet
        open={isCreating}
        onOpenChange={setIsCreating}
        onCreate={(goal) => setGoals((current) => [goal, ...current])}
      />
    </main>
  );
}
