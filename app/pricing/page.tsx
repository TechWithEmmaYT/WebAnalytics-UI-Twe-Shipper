import TabsFaq from "@/components/faq-tabs";
import { faqs } from "@/components/landing/data";
import { Footer } from "@/components/landing/footer";
import { Navbar } from "@/components/landing/navbar";
import { Pricing } from "@/components/landing/pricing";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Pricing headingLevel="h1" />
        <TabsFaq title="Billing questions" topics={{ Billing: faqs.topics.Billing, Privacy: faqs.topics.Privacy }} />
      </main>
      <Footer />
    </>
  );
}
