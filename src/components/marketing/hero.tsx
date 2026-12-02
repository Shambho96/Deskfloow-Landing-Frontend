"use client";

import { WordReveal } from "@/components/animations/word-reveal";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { ArrowRight, CalendarCheck, Check } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { HeroDashboard } from "./hero-dashboard";

export function Hero() {
  return (
    <section className="bg-background px-2 pt-[88px] pb-2 sm:px-5 sm:pt-[92px] sm:pb-5">
      <div className="landica-hero-gradient relative w-full overflow-hidden rounded-[24px] sm:rounded-[32px]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_28%_at_50%_0%,rgba(106,87,255,0.34),transparent_72%)]"
          aria-hidden
        />
        <div className="relative w-full px-3 pt-14 pb-3 sm:px-6 sm:pt-20 sm:pb-6">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", duration: 0.8, bounce: 0, delay: 0.1 }}
              className="eyebrow"
            >
              <span className="truncate">The Next-Generation Hotel PMS &amp; Guest Experience Platform</span>
            </motion.div>

            <h1 className="h-display mt-5 text-foreground">
              <WordReveal
                lines={["An Intelligent Hotel", "Operations Platform"]}
                highlight={["Intelligent", "Operations"]}
                baseDelay={0.15}
              />
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-[16px] leading-[24px] text-secondary-foreground/80 sm:text-[18px] [animation:wr_0.8s_0.75s_cubic-bezier(0.22,1,0.36,1)_both]">
              Unify your front desk, reservations, OTA channels, housekeeping, and WhatsApp confirmations in one connected workspace.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", duration: 0.8, bounce: 0.2, delay: 0.45 }}
              className="mt-7 flex items-center justify-center"
            >
              <ButtonLink href="/book-demo" size="lg" className="w-full sm:w-auto px-7">
                <CalendarCheck className="size-4.5" /> Book a Guided Demo <ArrowRight className="size-4" />
              </ButtonLink>
            </motion.div>

            <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-2 text-left sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-6 text-[12px] sm:text-[13px] font-medium text-foreground/80 [animation:wr_0.8s_1s_cubic-bezier(0.22,1,0.36,1)_both]">
              <span className="flex items-center gap-1.5">
                <Check className="size-3.5 sm:size-4 shrink-0 text-primary" /> 2-Way Instant OTA Sync
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="size-3.5 sm:size-4 shrink-0 text-primary" /> WhatsApp Confirmations
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="size-3.5 sm:size-4 shrink-0 text-primary" /> Multi-Property Ready
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="size-3.5 sm:size-4 shrink-0 text-primary" /> 99.9% Uptime SLA
              </span>
            </div>
          </div>

          {/* Full-width Hero Front Desk Visual Box with 3 KPI Cards on Right Side (50% over image, 50% outside image) */}
          <motion.div
            initial={{ opacity: 0, y: 120 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", duration: 1.2, bounce: 0, delay: 0.35 }}
            className="relative mx-auto mt-10 sm:mt-14 w-full"
          >
            <div className="relative lg:mr-[175px]">
              {/* Retained Front Desk Visual */}
              <div className="relative overflow-hidden rounded-[20px] sm:rounded-[26px] border border-border bg-card shadow-xl">
                <div className="relative aspect-[16/9] w-full bg-[#09090B]">
                  <Image
                    src="/images/pms-laptop-mockup.jpg"
                    alt="DeskFloow Hotel PMS running on a laptop at a luxury hotel reception desk"
                    fill
                    sizes="(min-width: 1280px) 1100px, 100vw"
                    className="object-cover"
                    priority
                  />
                  {/* Official DeskFloow branding on the laptop screen top bar */}
                  <div
                    className="pointer-events-none absolute top-[30.0%] left-[33.6%] flex h-[2.85%] w-[31.9%] items-center justify-between overflow-hidden rounded-t-[2px] bg-[#09090B] px-1 sm:px-2"
                    aria-hidden
                  >
                    <Logo tone="light" height={13} className="origin-left scale-75 gap-1 sm:scale-100 sm:gap-1.5" />
                    <span className="hidden text-[8px] font-medium text-[#8E7EFF] sm:inline lg:text-[9px]">Grand Palace · PMS</span>
                  </div>
                </div>
              </div>

              {/* 3 KPI Cards on the right side: 50% overlapping inside the image, 50% outside to the right */}
              <div className="mx-auto mt-5 sm:mt-8 mb-2 sm:mb-4 w-full max-w-[420px] lg:absolute lg:top-1/2 lg:right-0 lg:z-20 lg:my-0 lg:w-[350px] lg:max-w-none lg:translate-x-1/2 lg:-translate-y-1/2">
                <HeroDashboard />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
