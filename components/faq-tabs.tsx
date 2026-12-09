"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TabsFaqProps {
  topics?: Record<string, FaqItem[]>;
  title?: string;
  id?: string;
  className?: string;
}

const DEFAULT_TOPICS: Record<string, FaqItem[]> = {
  General: [
    {
      question: "What is Ledger?",
      answer: "A finance workspace for small teams. Invoices, spend and runway in one place, synced with your bank.",
    },
    {
      question: "Who is it for?",
      answer: "Founders and operators at companies with 2 to 200 people who want answers without a finance team.",
    },
    {
      question: "Is there a mobile app?",
      answer: "Yes, on iOS and Android. Snap receipts, approve spend and check runway on the go.",
    },
    {
      question: "How long does setup take?",
      answer: "About ten minutes. Connect your bank, invite your accountant and you're done.",
    },
  ],
  Billing: [
    {
      question: "How is pricing calculated?",
      answer: "A flat price per workspace. Teammates are free, so you never pay to add your accountant.",
    },
    {
      question: "Can I pay yearly?",
      answer: "Yes. Yearly plans get two months free and can be paid by card or bank transfer.",
    },
    {
      question: "Do you charge per transaction?",
      answer: "Never. Card and transfer fees are passed through at cost with no markup.",
    },
    {
      question: "What happens if I cancel?",
      answer: "You keep read-only access to everything and can export it all as CSV at any time.",
    },
  ],
  Security: [
    {
      question: "Where is data stored?",
      answer: "In SOC 2 certified data centres in the EU or US. You pick the region when you sign up.",
    },
    {
      question: "Can you move my money?",
      answer: "No. Bank connections are read-only. Payments always need a teammate's approval in your bank.",
    },
    { question: "Do you support SSO?", answer: "Google and Microsoft sign-in on every plan, SAML on Business." },
    {
      question: "Is there an audit log?",
      answer: "Every change is logged with who, what and when, and kept for seven years.",
    },
  ],
};

type Topic = string;

function moveWithArrows(event: KeyboardEvent<HTMLElement>) {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
  const next = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
  next?.focus();
  next?.click();
}

export default function TabsFaq({ topics = DEFAULT_TOPICS, title = "Questions, answered.", id, className }: TabsFaqProps) {
  const [topic, setTopic] = useState<Topic>(Object.keys(topics)[0]);
  const baseId = useId();

  return (
    <section id={id} className={cn("w-full bg-background py-24", className)}>
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="max-w-md text-4xl font-medium tracking-[-0.045em] text-balance sm:text-5xl">
            {title}
          </h2>
          <div
            role="tablist"
            aria-label="FAQ topics"
            onKeyDown={moveWithArrows}
            className="inline-flex items-center rounded-full border bg-muted/50 p-1"
          >
            {Object.keys(topics).map((key) => {
              const isActive = topic === key;
              return (
                <button
                  key={key}
                  id={`${baseId}-tab-${key}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setTopic(key)}
                  className={cn(
                    "relative text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 rounded-full px-4 py-1.5 text-muted-foreground hover:text-foreground",
                    isActive && "text-foreground",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="faq-topic"
                      className="absolute inset-0 rounded-full bg-background shadow-sm ring-1 ring-border"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{key}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${topic}`}
          className="mt-12 border-t border-dashed"
        >
          <motion.dl
            key={topic}
            className="grid sm:grid-cols-2"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.05 } } }}
          >
            {(topics[topic] ?? []).map((item, index) => (
              <motion.div
                key={item.question}
                variants={{
                  hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
                  show: { opacity: 1, y: 0, filter: "blur(0px)" },
                }}
                className={`border-b border-dashed py-8 sm:px-8 ${index % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0"}`}
              >
                <dt className="font-medium">{item.question}</dt>
                <dd className="mt-2 text-sm leading-6 text-muted-foreground">{item.answer}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
