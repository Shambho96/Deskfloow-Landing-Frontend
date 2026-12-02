"use client";

import { ButtonLink } from "@/components/ui/button";
import { cn, inr } from "@/lib/utils";
import { Check, Minus, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Billing = "monthly" | "yearly";

/**
 * ILLUSTRATIVE pricing — not final commercial rates. Yearly is shown as
 * 12 × monthly (no discount is configured, so none is implied).
 */
export const plans = [
  { id: "boutique", name: "Boutique", for: "For small independent hotels and inns", perRoom: 249, unit: "per room / month", min: "Up to 30 rooms", cta: "Book a demo", href: "/book-demo", features: ["Front desk PMS & tape chart", "Direct booking engine", "Housekeeping & floor plan", "Guest CRM", "WhatsApp templates (requires your WABA)"] },
  { id: "growth", name: "Growth", for: "For growing hotels and full-service resorts", perRoom: 399, unit: "per room / month", min: "Up to 150 rooms", cta: "Book a demo", href: "/book-demo", featured: true, features: ["Everything in Boutique", "OTA channel manager (per channel setup)", "Restaurant & room-service orders", "Folios, invoices & shift register", "Analytics & revenue dashboards"] },
  { id: "enterprise", name: "Enterprise", for: "For multi-property groups and chains", perRoom: null, unit: "", min: "Multiple properties", cta: "Contact Team", href: "/contact", features: ["Everything in Growth", "Multi-property switching", "Centralized portfolio analytics", "Custom integrations & onboarding", "Dedicated success contact"] },
] as const;

export const comparisonRows: { label: string; values: (boolean | string)[] }[] = [
  { label: "Front desk PMS & tape chart", values: [true, true, true] },
  { label: "Direct booking engine", values: [true, true, true] },
  { label: "Housekeeping & 2D floor plan", values: [true, true, true] },
  { label: "Guest CRM & loyalty tiers", values: [true, true, true] },
  { label: "WhatsApp templates", values: ["Basic", "Full", "Full"] },
  { label: "OTA channel manager", values: [false, true, true] },
  { label: "Restaurant & room-service orders", values: [false, true, true] },
  { label: "Folios & shift register", values: [false, true, true] },
  { label: "Multi-property", values: [false, false, true] },
];

/** Signature animation 09 — animated monthly/yearly toggle. */
export function PricingCards({ showTable = false }: { showTable?: boolean }) {
  const [billing, setBilling] = useState<Billing>("monthly");
  const mult = billing === "monthly" ? 1 : 12;

  return (
    <div>
      <div className="flex flex-col items-center gap-3">
        <div className="relative flex rounded-full border border-border bg-secondary p-1" role="radiogroup" aria-label="Billing period">
          {(["monthly", "yearly"] as const).map((b) => (
            <button key={b} role="radio" aria-checked={billing === b} onClick={() => setBilling(b)} className={cn("relative z-10 rounded-full px-5 py-2 text-[14px] font-medium capitalize transition-colors", billing === b ? "text-white" : "text-muted-foreground hover:text-foreground")}>
              {billing === b && <motion.span layoutId="billing-pill" className="absolute inset-0 -z-10 rounded-full bg-primary" transition={{ ease: [1, 0, 0.38, 1], duration: 0.4 }} />}
              {b}
            </button>
          ))}
        </div>
        <p className="text-[12.5px] text-muted-foreground">Illustrative pricing for evaluation · excludes taxes · final rates on request</p>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((p, idx) => {
          const featured = "featured" in p && p.featured;
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ type: "spring", stiffness: 250, damping: 55, mass: 2.9, delay: idx * 0.12 }}
              className="flex flex-col rounded-[32px] bg-secondary p-2.5 pb-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                className={cn(
                  "relative flex flex-col rounded-[26px] p-5 sm:p-6",
                  featured
                    ? "text-white shadow-[0_30px_90px_-3.75px_rgba(9,9,11,0.12)]"
                    : "bg-card text-foreground shadow-[0_30px_90px_-3.75px_rgba(245,245,245,0.25)]",
                )}
                style={
                  featured
                    ? { background: "radial-gradient(100% 100% at 89.1% 14.6%, #4F38FF 0%, #09090B 100%)" }
                    : undefined
                }
              >
                {featured && (
                  <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-full bg-card/15 px-3 py-1 text-[11.5px] font-semibold text-white backdrop-blur">
                    <Sparkles className="size-3" /> Most complete for single properties
                  </span>
                )}
                <p className="text-[20px] font-semibold leading-[24px]">{p.name}</p>
                <p className={cn("mt-1.5 text-[14px]", featured ? "text-white/75" : "text-muted-foreground")}>{p.for}</p>
                <div className="mt-8 h-[72px]">
                  {p.perRoom ? (
                    <>
                      <div className="flex items-end gap-1.5 overflow-hidden">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span key={billing} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.35 }} className="text-[44px] leading-none font-semibold tracking-tight">
                            {inr(p.perRoom * mult)}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                      <p className={cn("mt-1.5 text-[13px]", featured ? "text-white/70" : "text-muted-foreground")}>
                        per room / {billing === "monthly" ? "month" : "year, billed annually"} · {p.min}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-[36px] leading-none font-semibold tracking-tight">Contact us</p>
                      <p className={cn("mt-2 text-[13px]", featured ? "text-white/70" : "text-muted-foreground")}>Tailored to your portfolio</p>
                    </>
                  )}
                </div>
                <ButtonLink href={p.href} variant={featured ? "light" : "primary"} className="mt-6 w-full">
                  {p.cta}
                </ButtonLink>
              </div>

              <ul className="flex-1 space-y-3 px-4 pt-5 pb-1">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-[14px] text-secondary-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      {showTable && (
        <div className="mt-14 overflow-x-auto rounded-[32px] border border-border bg-card scrollbar-thin">
          <table className="w-full min-w-[640px] text-[14px]">
            <caption className="sr-only">Plan feature comparison</caption>
            <thead>
              <tr className="border-b border-border bg-secondary/70 text-left">
                <th scope="col" className="px-5 py-4 font-semibold text-foreground">Feature</th>
                {plans.map((p) => <th key={p.id} scope="col" className="px-5 py-4 text-center font-semibold text-foreground">{p.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((r) => (
                <tr key={r.label} className="border-b border-border last:border-0">
                  <th scope="row" className="px-5 py-3 text-left font-normal text-foreground">{r.label}</th>
                  {r.values.map((v, i) => (
                    <td key={i} className="px-5 py-3 text-center">
                      {v === true ? <Check className="mx-auto size-4 text-primary" aria-label="Included" /> : v === false ? <Minus className="mx-auto size-4 text-muted-foreground/50" aria-label="Not included" /> : <span className="text-[13px] text-muted-foreground">{v}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
