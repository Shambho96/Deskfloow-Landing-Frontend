"use client";

import { SectionHeading } from "@/components/ui/reveal";
import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { useRef } from "react";

const reviews = [
  {
    name: "Rajesh Sharma",
    role: "General Manager · The Heritage Grand Palace",
    highlight: "Saved 2.5 hours every evening during peak check-in.",
    text: "The tape chart is lightning fast, and syncing housekeeping with arrivals prevented every check-in delay.",
  },
  {
    name: "Priya Nair",
    role: "Owner & Host · Wayanad Mist Villa",
    highlight: "Shifted 38% of our bookings to direct in 90 days.",
    text: "DeskFloow's direct booking engine and automated WhatsApp confirmations cut our OTA commission bleed.",
  },
  {
    name: "Vikramaditya Roy",
    role: "Director of Ops · Royal Orchid Suites",
    highlight: "Unified front desk, restaurant POS and folios in one.",
    text: "Our front desk, restaurant POS billing, and shift registers now live on one single screen.",
  },
  {
    name: "Dr. Ananya Deshmukh",
    role: "Boutique Hotelier · The Urban Retreat",
    highlight: "Guest satisfaction jumped to 4.9/5 on TripAdvisor.",
    text: "Guests receive check-in details, digital keys, and breakfast QR menus automatically on WhatsApp.",
  },
  {
    name: "Capt. Harshvardhan Patel",
    role: "Managing Partner · Pineview Lodge",
    highlight: "Zero double bookings with sub-second OTA sync.",
    text: "Seamless 2-way rate and inventory updates across Booking.com, Airbnb, and MakeMyTrip.",
  },
];

const bottomRowReviews = [...reviews.slice(2), ...reviews.slice(0, 2)];

function TestimonialCard({
  r,
  hidden,
}: {
  r: (typeof reviews)[number];
  hidden: boolean;
}) {
  return (
    <figure
      aria-hidden={hidden}
      className="group flex min-h-[260px] sm:min-h-[300px] w-[265px] sm:w-[330px] shrink-0 select-none flex-col justify-between rounded-[26px] sm:rounded-[32px] border border-border bg-card p-5 sm:p-[28px] text-card-foreground shadow-2xs transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_20px_44px_-14px_rgba(79,56,255,0.16)]"
    >
      <div>
        <svg
          viewBox="0 0 32 24"
          fill="none"
          className="h-5 w-6 text-primary transition-transform duration-300 group-hover:scale-110"
          aria-hidden
        >
          <path
            d="M0 24V13.8C0 6.1 4.1 1.4 11.4 0l1.4 4C8.4 5.1 6.4 7.7 6.1 11.4H12V24H0Zm18.8 0V13.8C18.8 6.1 22.9 1.4 30.2 0l1.4 4c-4.4 1.1-6.4 3.7-6.7 7.4h5.9V24H18.8Z"
            fill="currentColor"
          />
        </svg>

        <p className="mt-4 text-[17.5px] leading-[24px] font-semibold tracking-[-0.02em] text-card-foreground">
          {r.highlight}
        </p>
        <blockquote className="mt-2.5 text-[14.5px] leading-[21px] text-muted-foreground">
          {r.text}
        </blockquote>
      </div>

      <figcaption className="mt-7 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold text-card-foreground">{r.name}</p>
          <p className="truncate text-[13px] text-muted-foreground">{r.role}</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/12 text-[14px] font-semibold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
          {r.name
            .split(" ")
            .filter((part) => !part.endsWith("."))
            .slice(0, 2)
            .map((n) => n[0])
            .join("")}
        </span>
      </figcaption>
    </figure>
  );
}

function InfiniteRow({
  items,
  direction,
  delay = 0,
}: {
  items: typeof reviews;
  direction: 1 | -1;
  delay?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const baseSpeed = direction * 28; // slow infinite drift (px/sec), continues on hover
  const boostRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);

  useAnimationFrame((_, delta) => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const dt = Math.min(delta, 50) / 1000;
    const currentVelocity = baseSpeed + boostRef.current;
    boostRef.current *= Math.pow(0.06, dt); // smooth coast back to baseSpeed

    let next = x.get() + currentVelocity * dt;
    // Wrap seamlessly within [-halfWidth, 0)
    if (next <= -halfWidth) next += halfWidth;
    if (next > 0) next -= halfWidth;
    x.set(next);
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: "spring", stiffness: 250, damping: 55, mass: 2.9, delay }}
      className="touch-pan-y overflow-hidden py-1 cursor-grab active:cursor-grabbing"
      onWheel={(e) => {
        if (Math.abs(e.deltaX) > 0) {
          boostRef.current -= e.deltaX * 14;
        }
      }}
      onPointerDown={(e) => {
        draggingRef.current = true;
        lastXRef.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) {
          const dx = e.clientX - lastXRef.current;
          lastXRef.current = e.clientX;
          boostRef.current += dx * 28;
        } else if (e.movementX !== 0) {
          // Moving mouse left/right while hovering speeds up in that direction
          boostRef.current += e.movementX * 12;
        }
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerLeave={() => {
        draggingRef.current = false;
      }}
    >
      <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-5 will-change-transform">
        {[...items, ...items].map((r, i) => (
          <TestimonialCard key={`${r.name}-${i}`} r={r} hidden={i >= items.length} />
        ))}
      </motion.div>
    </motion.div>
  );
}

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-secondary py-20 sm:py-[100px]" id="reviews">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Trusted by 250+ Hoteliers"
          title="Loved by hotel owners, general managers and front desks."
          lead="From boutique heritage properties to luxury resorts and serviced villas, see how hospitality teams run in flow with DeskFloow."
        />
      </div>

      {/* Contained Landica-width viewport with soft left & right edge fade */}
      <div className="relative mx-auto mt-10 sm:mt-14 max-w-[1220px] overflow-hidden px-2 sm:px-6">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-6 sm:w-36 bg-gradient-to-r from-secondary via-secondary/85 to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-6 sm:w-36 bg-gradient-to-l from-secondary via-secondary/85 to-transparent"
          aria-hidden
        />

        <div className="space-y-5">
          {/* Top row — infinite slow right drift + fast left/right move */}
          <InfiniteRow items={reviews} direction={1} delay={0.08} />
          {/* Bottom row — infinite slow left drift + fast left/right move */}
          <InfiniteRow items={bottomRowReviews} direction={-1} delay={0.2} />
        </div>
      </div>
    </section>
  );
}
