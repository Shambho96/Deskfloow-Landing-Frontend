import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ArrowRight, CalendarCheck, MessageSquare } from "lucide-react";

export function FinalCta() {
  return (
    <section className="bg-background px-2 pt-4 pb-6 sm:px-5 sm:pt-8 sm:pb-10">
      <Reveal className="landica-hero-gradient relative mx-auto max-w-[1560px] overflow-hidden rounded-[24px] sm:rounded-[32px] px-5 py-16 text-center text-foreground sm:px-16 sm:py-24">
        <div className="relative mx-auto max-w-[1100px]">
          <div className="eyebrow mx-auto mb-5">
            Transform Your Hotel Operations
          </div>
          <h2 className="mx-auto max-w-3xl text-[30px] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-[52px] sm:leading-[56px]">
            Make every part of your hotel work <span className="text-primary">in perfect flow.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[16px] sm:text-[18px] text-secondary-foreground/80 leading-[24px]">
            Bring front-desk operations, reservations, room management, housekeeping, guest profiles, billing, and WhatsApp confirmations into one connected workspace.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/book-demo" variant="primary" size="lg" className="w-full sm:w-auto">
              <CalendarCheck className="size-4.5" /> Book a Personalized Demo <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="light" size="lg" className="w-full sm:w-auto">
              <MessageSquare className="size-4" /> Contact Us
            </ButtonLink>
          </div>
          <p className="mt-6 text-[13px] font-medium text-secondary-foreground/70">
            Unified PMS workspace · Multi-property ready · Tailored guided walkthroughs
          </p>
        </div>
      </Reveal>
    </section>
  );
}
