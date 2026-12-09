import type { ComponentType, ReactNode } from "react";
import { Boxes, Command, Hexagon, Layers, Orbit, Triangle, Waves, Zap } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Marquee } from "@/components/ui/twe-ui/marquee";
import { cn } from "@/lib/utils";

export interface Testimonial {
  company: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  quote: string;
  name: string;
  role: string;
  avatarSrc?: string;
}

export interface MarqueeGridTestimonialsProps {
  testimonials?: Testimonial[];
  title?: ReactNode;
  description?: ReactNode;
  className?: string;
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    company: "Northwind",
    icon: Triangle,
    quote: "We cut onboarding time in half. The polish matches what we ship to customers.",
    name: "Sarah Chen",
    role: "VP Engineering",
  },
  {
    company: "Orbit Labs",
    icon: Orbit,
    quote: "Finally a kit that feels intentional. Our marketing site shipped in days.",
    name: "Marcus Webb",
    role: "Design Lead",
  },
  {
    company: "Stackforge",
    icon: Layers,
    quote: "Performance and looks without compromise. Exactly what the rebrand needed.",
    name: "Elena Ruiz",
    role: "CTO",
  },
  {
    company: "Fieldline",
    icon: Waves,
    quote: "The team adopted it overnight. The docs and demos are first class.",
    name: "James Okonkwo",
    role: "Product Ops",
  },
  {
    company: "Relay",
    icon: Zap,
    quote: "We went from mockup to production without a single redesign round.",
    name: "Daniel Frost",
    role: "COO",
  },
  {
    company: "Kernel",
    icon: Hexagon,
    quote: "Open, composable and beautiful. Our engineers enjoy building with it.",
    name: "Priya Nair",
    role: "Staff Engineer",
  },
  {
    company: "Harbor",
    icon: Boxes,
    quote: "Conversion on our landing page jumped after the refresh.",
    name: "Chris Meyer",
    role: "Growth",
  },
  {
    company: "Arc Studio",
    icon: Command,
    quote: "We use it across three products now. Same quality, much faster.",
    name: "Nina Volkov",
    role: "Founder",
  },
];

const DEFAULT_TITLE = "Trusted in production, not just in demos";
const DEFAULT_DESCRIPTION = "Short notes from teams who ship with the same polish they show customers.";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

function Row({ items, reverse = false }: { items: Testimonial[]; reverse?: boolean }) {
  return (
    <Marquee speed={28} reverse={reverse} hoverSpeed={0} autoFill fade className="border-b [--marquee-gap:0px]">
      {items.map((item) => (
        <figure
          key={item.name}
          className="group w-80 shrink-0 border-r p-6 transition-colors duration-300 hover:bg-background sm:w-96 sm:p-8"
        >
          <div className="flex items-center gap-2 text-muted-foreground transition-colors group-hover:text-foreground">
            <item.icon className="size-4" strokeWidth={2.5} />
            <span className="text-sm font-semibold tracking-tight">{item.company}</span>
          </div>
          <blockquote className="mt-5 text-[15px] leading-relaxed text-foreground/80">{item.quote}</blockquote>
          <figcaption className="mt-6 flex items-center gap-3">
            <Avatar className="size-8 ring-1 ring-border">
              {item.avatarSrc && <AvatarImage src={item.avatarSrc} alt={item.name} />}
              <AvatarFallback className="bg-muted text-[11px] font-semibold">{initials(item.name)}</AvatarFallback>
            </Avatar>
            <span>
              <span className="block text-sm font-medium">{item.name}</span>
              <span className="block text-xs text-muted-foreground">
                {item.role}, {item.company}
              </span>
            </span>
          </figcaption>
        </figure>
      ))}
    </Marquee>
  );
}

export default function MarqueeGridTestimonials({
  testimonials = DEFAULT_TESTIMONIALS,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  className,
}: MarqueeGridTestimonialsProps) {
  const half = Math.ceil(testimonials.length / 2);
  return (
    <section className={cn("w-full bg-muted/40 py-24", className)}>
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
        <p className="mt-3 text-muted-foreground">{description}</p>
      </div>
      <div className="mt-14 border-t">
        <Row items={testimonials.slice(0, half)} />
        <Row items={testimonials.slice(half)} reverse />
      </div>
    </section>
  );
}
