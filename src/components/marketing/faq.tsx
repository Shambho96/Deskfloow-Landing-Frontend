"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const faqItems = [
  {
    question: "What is DeskFloow?",
    answer:
      "DeskFloow is an intelligent hotel property management platform designed to bring front-desk operations, reservations, room management, housekeeping, guest profiles, billing, and guest communication into one connected workspace.",
  },
  {
    question: "Can DeskFloow manage reservations from multiple OTAs?",
    answer:
      "DeskFloow is designed to centralize reservations from supported booking channels and direct booking sources. Actual channel availability and synchronization depend on the integrations configured for your property.",
  },
  {
    question: "Does DeskFloow support direct bookings?",
    answer:
      "Yes. DeskFloow includes a direct booking experience concept that helps hotels accept reservations through their own booking links and website, subject to the booking engine and payment configuration available to the property.",
  },
  {
    question: "Can I send booking confirmations through WhatsApp?",
    answer:
      "DeskFloow is designed to support guest communication workflows such as booking confirmations, pre-arrival messages, check-in instructions, and service updates. Actual WhatsApp delivery requires a configured and authorized WhatsApp Business integration.",
  },
  {
    question: "Does DeskFloow include housekeeping management?",
    answer:
      "Yes. DeskFloow provides room-status and housekeeping workflow capabilities for tracking room readiness, cleaning progress, dirty rooms, and out-of-order rooms.",
  },
  {
    question: "Can I manage multiple hotel properties?",
    answer:
      "DeskFloow is designed to support multi-property workflows so authorized users can switch between properties and manage the relevant operational information according to their access permissions.",
  },
  {
    question: "Can DeskFloow manage restaurant and room-service orders?",
    answer:
      "DeskFloow can present and manage connected order workflows, including order status, room association, guest details, and service updates. Availability of external POS integrations depends on the configured implementation.",
  },
  {
    question: "Does DeskFloow support guest profiles and stay history?",
    answer:
      "Yes. The platform is designed to organize guest information, reservation history, preferences, and relevant operational details in one place, subject to the property's configuration and data permissions.",
  },
  {
    question: "Can I track hotel occupancy and revenue?",
    answer:
      "DeskFloow provides dashboard and analytics capabilities for reviewing occupancy, arrivals, departures, booking sources, and financial performance based on the data available in the system.",
  },
  {
    question: "Is DeskFloow suitable for small hotels and large properties?",
    answer:
      "DeskFloow is designed for independent hotels, boutique properties, resorts, and multi-property hospitality businesses. The appropriate configuration depends on your property's operational requirements.",
  },
  {
    question: "Can I see how DeskFloow works before using it?",
    answer:
      "Yes. Visitors can explore the available product demonstration or contact the DeskFloow team to arrange a walkthrough.",
  },
  {
    question: "How can I contact DeskFloow?",
    answer:
      "Use the Contact Us button in the navigation to reach the DeskFloow team for product information, onboarding questions, and demonstration requests.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-secondary py-20 sm:py-[100px]">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Support & Clarity"
          title="Frequently Asked Questions"
          lead="Everything you need to know about managing your hotel with DeskFloow."
        />

        <div className="mx-auto mt-14 max-w-[750px]">
          <div className="space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              const buttonId = `faq-question-${idx}`;
              const panelId = `faq-answer-${idx}`;

              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ type: "spring", stiffness: 250, damping: 55, mass: 2.9, delay: Math.min(idx * 0.06, 0.4) }}
                  className={cn(
                    "overflow-hidden rounded-[30px] border-[1.5px] border-border transition-colors duration-300",
                    isOpen ? "bg-card shadow-sm" : "bg-card/60 hover:bg-card hover:shadow-xs",
                  )}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:px-[30px] sm:py-[24px]"
                    >
                      <span
                        className={cn(
                          "text-[16px] font-semibold tracking-tight sm:text-[18px]",
                          isOpen ? "text-foreground" : "text-secondary-foreground",
                        )}
                      >
                        {item.question}
                      </span>

                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
                        className={cn(
                          "grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-200",
                          isOpen
                            ? "bg-primary text-white"
                            : "bg-secondary text-foreground",
                        )}
                        aria-hidden
                      >
                        <Plus className="size-4" />
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: "spring", duration: 0.4, bounce: 0.1 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-[15px] sm:text-[16px] leading-[24px] text-secondary-foreground sm:px-[30px] sm:pb-[26px]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

