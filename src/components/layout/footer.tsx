"use client";

import { Logo } from "@/components/ui/logo";
import { platformNav } from "@/data/nav";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

const cols = [
  {
    title: "Features",
    links: platformNav.map((n) => ({ label: n.label, href: n.href })),
  },
  {
    title: "Navigation",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Book a Demo", href: "/book-demo" },
      { label: "FAQs", href: "/#faq" },
    ],
  },
  {
    title: "Resources & Legal",
    links: [
      { label: "How DeskFloow Works", href: "/#how-it-works" },
      { label: "Hotelier Reviews", href: "/#reviews" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-secondary p-2.5 sm:p-5 text-foreground">
      <div className="mx-auto max-w-[1440px] rounded-[24px] sm:rounded-[32px] border border-border bg-card p-2.5 sm:p-3 shadow-sm">
        {/* Top Landica-style glowing highlight banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", duration: 0.55, bounce: 0 }}
          className="relative overflow-hidden rounded-[20px] sm:rounded-[26px] bg-secondary px-4 py-7 sm:px-12 sm:py-[50px]"
        >
          {/* Exact Landica Glow Left & Glow Right */}
          <div
            className="pointer-events-none absolute -bottom-[275px] -left-[537px] h-[404px] w-[1408px] -rotate-[150deg] rounded-[150px] bg-accent/85 blur-[100px]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-[465px] -bottom-[275px] h-[404px] w-[1408px] -rotate-[30deg] rounded-[150px] bg-accent/85 blur-[100px]"
            aria-hidden
          />

          <div className="relative mx-auto flex max-w-[1100px] flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <Logo height={36} />
              <p className="mt-3 text-[15px] leading-[22px] font-medium text-foreground/85">
                DeskFloow is a hotel property management platform that brings reservations, front desk, OTA distribution,
                housekeeping, guest communication, orders and analytics into one workspace.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 text-[13.5px]">
              <Link
                href="/about"
                className="rounded-full border border-border bg-card/90 px-4 py-2 font-semibold text-foreground shadow-xs backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-card"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-border bg-card/90 px-4 py-2 font-semibold text-foreground shadow-xs backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-card"
              >
                Contact Us
              </Link>
              <Link
                href="/book-demo"
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#09090B] px-5 py-2 font-semibold text-white shadow-[inset_0_-3px_12px_0_rgba(106,87,255,0.75)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#262629]"
              >
                Book a Demo <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Footer link columns */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1100px] px-4 py-12 sm:px-8 sm:py-14"
        >
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-normal text-foreground">
                  <span className="size-1.5 rounded-full bg-primary" aria-hidden />
                  {c.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="group inline-flex items-center gap-1.5 text-[14px] text-muted-foreground transition-colors duration-200 hover:text-primary"
                      >
                        <span>{l.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 DeskFloow. The Intelligent Hotel Property Management &amp; Guest Experience Platform.</p>
            <div className="flex flex-wrap gap-5">
              <Link href="/about" className="transition-colors hover:text-primary">About Us</Link>
              <Link href="/pricing" className="transition-colors hover:text-primary">Pricing</Link>
              <Link href="/privacy" className="transition-colors hover:text-primary">Privacy</Link>
              <Link href="/terms" className="transition-colors hover:text-primary">Terms</Link>
              <Link href="/contact" className="transition-colors hover:text-primary">Contact Us</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
