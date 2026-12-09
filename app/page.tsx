import TabsFaq from "@/components/faq-tabs";
import LogoStrip from "@/components/marquees-logo-strip";
import GridStats from "@/components/stats-grid";
import MarqueeGridTestimonials from "@/components/testimonials-marquee-grid";
import { Closing } from "@/components/landing/closing";
import { faqs, integrations, stats, testimonials } from "@/components/landing/data";
import { Features } from "@/components/landing/features";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Navbar } from "@/components/landing/navbar";
import { Pricing } from "@/components/landing/pricing";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <div className="border-b">
          <LogoStrip logos={integrations.logos} title={integrations.title} className="mx-auto max-w-6xl border-x" />
        </div>
        <Features />
        <HowItWorks />
        <GridStats title={stats.title} description={stats.description} stats={stats.items} />
        <div id="customers" className="scroll-mt-14">
          <MarqueeGridTestimonials
            title={testimonials.title}
            description={testimonials.description}
            testimonials={testimonials.items}
          />
        </div>
        <Pricing />
        <TabsFaq id="faq" title={faqs.title} topics={faqs.topics} className="scroll-mt-14" />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
