import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { PricingCards } from "@/components/marketing/pricing";
import { FinalCta } from "@/components/marketing/final-cta";
import { SectionHeading } from "@/components/ui/reveal";
import { ChevronDown } from "lucide-react";
import { coreSeoKeywords, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hotel PMS Pricing — Boutique, Growth & Multi-Property Plans",
  description:
    "Transparent cloud hotel PMS pricing for independent boutique hotels, resorts, homestays, and multi-property groups. Includes front desk software, tape chart, 2-way OTA channel manager, 0% commission direct booking engine, WhatsApp alerts, and GST billing.",
  keywords: [
    "hotel PMS pricing",
    "hotel management software price India",
    "affordable cloud hotel PMS",
    "hotel channel manager pricing",
    ...coreSeoKeywords.slice(0, 12),
  ],
  alternates: { canonical: "/pricing" },
  openGraph: {
    type: "website",
    url: `${siteUrl}/pricing`,
    siteName: "DeskFloow",
    title: "Hotel PMS Pricing — Boutique, Growth & Enterprise Plans · DeskFloow",
    description:
      "Compare DeskFloow plans for boutique hotels, full-service resorts, and multi-property hospitality groups.",
  },
};

const faqs = [
  ["Are these final prices?", "No. The prices shown are illustrative to help you evaluate fit. Final commercial rates depend on your room count, properties and integrations, and are shared during a demo."],
  ["Is there a discount for yearly billing?", "No discount is configured at the moment. The yearly figure is simply twelve months of the monthly price."],
  ["Is there a free trial?", "We don't offer a self-serve trial yet. You can explore the full interactive demo with sample data any time, and book a guided demo for your property."],
  ["Which OTAs are supported?", "OTA connections are set up per channel. The demo simulates several channels; none are live yet. Contact our team for the current connection status of each channel."],
  ["Can I use my own WhatsApp number?", "WhatsApp messaging requires your own WhatsApp Business Platform account, approved templates and guest opt-in. Until that is configured, messages remain in demo mode."],
  ["How is room count measured?", "Plans are packaged per sellable room per month. Enterprise is quoted per portfolio."],
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function PricingPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Pricing" }]} eyebrow="Pricing" title="Simple packaging for every property size." lead="Illustrative pricing — final rates are confirmed with your team. No hidden promotions, no implied discounts." />
      <section className="container-x pb-20">
        <PricingCards showTable />
      </section>
      <section className="container-x pb-24">
        <SectionHeading align="center" title="Frequently asked questions" />
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-border rounded-3xl border border-border bg-card text-card-foreground">
          {faqs.map(([q, a]) => (
            <details key={q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-medium text-foreground">
                {q}
                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <FinalCta />
    </>
  );
}
