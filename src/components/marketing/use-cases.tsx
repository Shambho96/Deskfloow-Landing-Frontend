"use client";

import { SectionHeading } from "@/components/ui/reveal";
import { BarChart3, BedDouble, CalendarCheck, MessageSquare, Sparkles, TrendingUp, Users, UtensilsCrossed } from "lucide-react";
import { motion } from "motion/react";

const useCases = [
  {
    title: "Front Desk & Reservations",
    description:
      "Manage walk-ins, 7-day drag-and-drop tape charts, and instant room assignments from one reception screen.",
    Icon: BedDouble,
    BgIcon: CalendarCheck,
    href: "/features/front-desk",
  },
  {
    title: "WhatsApp Guest Concierge",
    description:
      "Send automated booking confirmations, pre-arrival details, and QR room-service menus directly on WhatsApp.",
    Icon: MessageSquare,
    BgIcon: UtensilsCrossed,
    href: "/features/whatsapp",
  },
  {
    title: "Smart Housekeeping & Ops",
    description:
      "Sync live room readiness, block dirty-room check-ins automatically, and coordinate floor staff in real time.",
    Icon: Sparkles,
    BgIcon: Users,
    href: "/features/housekeeping",
  },
  {
    title: "Revenue & Portfolio Analytics",
    description:
      "Track occupancy, ADR, RevPAR, and OTA channel mix across a single boutique hotel or an entire group.",
    Icon: BarChart3,
    BgIcon: TrendingUp,
    href: "/features/analytics",
  },
];

export function UseCases() {
  return (
    <section className="bg-background py-20 sm:py-[100px]">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Built for every team"
          title="Fits every hospitality workflow."
          lead="Flexible enough to support boutique homestays, full-service resorts, and multi-property hotel groups."
        />

        <div className="mx-auto mt-14 grid max-w-[1144px] gap-6 sm:grid-cols-2">
          {useCases.map((item, idx) => {
            const Icon = item.Icon;
            const BgIcon = item.BgIcon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 55,
                  mass: 2.9,
                  delay: (idx % 2) * 0.12 + Math.floor(idx / 2) * 0.08,
                }}
                className="group flex flex-col gap-5"
              >
                {/* Landica-style glowing visual box (560x420 proportion, radius 32px) */}
                <div className="relative flex h-[220px] sm:h-[400px] items-center justify-center overflow-hidden rounded-[24px] sm:rounded-[32px] bg-secondary transition-transform duration-300 group-hover:-translate-y-1">
                  {/* Top-left & bottom-right Landica #6A57FF corner glows */}
                  <div
                    className="pointer-events-none absolute -top-24 -left-24 size-60 sm:size-72 rounded-full bg-accent/80 blur-[70px] sm:blur-[80px] transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden
                  />
                  <div
                    className="pointer-events-none absolute -right-24 -bottom-24 size-60 sm:size-72 rounded-full bg-accent/80 blur-[70px] sm:blur-[80px] transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden
                  />

                  {/* Subtle background silhouette */}
                  <div
                    className="pointer-events-none absolute translate-x-10 -translate-y-7 sm:translate-x-14 sm:-translate-y-10 rounded-[22px] sm:rounded-[34px] bg-card/65 p-4 sm:p-8 text-muted-foreground/30 shadow-xs"
                    aria-hidden
                  >
                    <BgIcon className="size-14 sm:size-24 stroke-[1.75]" />
                  </div>

                  {/* Bold foreground dark + Primary icon card */}
                  <div className="relative z-10 flex size-[96px] sm:size-[152px] -translate-x-4 translate-y-3 sm:-translate-x-5 sm:translate-y-4 items-center justify-center rounded-[24px] sm:rounded-[36px] border border-white/10 bg-[#09090B] shadow-[0_24px_48px_-12px_rgba(9,9,11,0.38)] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="size-11 sm:size-[72px] text-primary stroke-[2.2]" />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="text-[22px] sm:text-[24px] leading-[28px] font-semibold tracking-[-0.02em] text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-[16px] sm:text-[18px] leading-[24px] text-secondary-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
