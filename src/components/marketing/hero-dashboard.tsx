"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  BedDouble,
  CalendarCheck,
  DoorOpen,
  Network,
  Sparkles,
} from "lucide-react";
import { propertySnapshot } from "@/lib/metrics";
import { channels } from "@/data/channels";
import { cn } from "@/lib/utils";

const snap = propertySnapshot("grand-palace");
const cleanCount = snap.rooms.filter((r) => r.housekeeping === "clean").length;
const cleaningCount = snap.rooms.filter((r) => r.housekeeping === "cleaning").length;
const dirtyCount = snap.rooms.filter((r) => r.housekeeping === "dirty").length;
const demoChannelCount = channels.filter((c) => c.state === "demo").length;

interface KpiCardData {
  id: string;
  label: string;
  badge: string;
  icon: typeof BedDouble;
  headline: string;
  stats: { label: string; value: string; tone?: "default" | "brand" | "gold" | "success" }[];
}

const kpiCards: KpiCardData[] = [
  {
    id: "occupancy",
    label: "Live Occupancy",
    badge: `${snap.occupancy}% Occupied`,
    icon: BedDouble,
    headline: `${snap.occupancy}%`,
    stats: [
      { label: "Occupied", value: `${snap.inHouse.length} rooms`, tone: "brand" },
      { label: "Total rooms", value: `${snap.rooms.length} rooms`, tone: "default" },
      { label: "Occupancy", value: `${snap.occupancy}%`, tone: "gold" },
    ],
  },
  {
    id: "arrivals",
    label: "Today's Arrivals",
    badge: `${snap.arrivals.length + 2} Expected`,
    icon: CalendarCheck,
    headline: `${snap.arrivals.length + 2} Guests`,
    stats: [
      { label: "Expected", value: `${snap.arrivals.length + 2} arrivals`, tone: "brand" },
      { label: "Checked in", value: "2 guests", tone: "success" },
      { label: "Pending", value: `${snap.arrivals.length} check-ins`, tone: "gold" },
    ],
  },
  {
    id: "departures",
    label: "Today's Departures",
    badge: `${snap.departures.length + 2} Scheduled`,
    icon: DoorOpen,
    headline: `${snap.departures.length + 2} Checkouts`,
    stats: [
      { label: "Scheduled", value: `${snap.departures.length + 2} rooms`, tone: "brand" },
      { label: "Completed", value: `${snap.departures.length} departed`, tone: "success" },
      { label: "Pending", value: "2 in-house", tone: "gold" },
    ],
  },
  {
    id: "ota",
    label: "OTA Reservations",
    badge: `${demoChannelCount} Channels`,
    icon: Network,
    headline: `${snap.reservations.length} Bookings`,
    stats: [
      { label: "Direct & B.com", value: "5 bookings", tone: "brand" },
      { label: "Agoda & MMT", value: "5 bookings", tone: "default" },
      { label: "Sync status", value: "2-Way Live", tone: "success" },
    ],
  },
  {
    id: "housekeeping",
    label: "Housekeeping",
    badge: `${cleanCount}/${snap.rooms.length} Ready`,
    icon: Sparkles,
    headline: `${cleanCount} Clean`,
    stats: [
      { label: "Clean rooms", value: `${cleanCount} ready`, tone: "success" },
      { label: "In progress", value: `${cleaningCount} cleaning`, tone: "brand" },
      { label: "Turnaround", value: `${dirtyCount} dirty`, tone: "gold" },
    ],
  },
];

/**
 * Vertical 3-card KPI conveyor positioned on the right edge of the Hero image
 * (50% overlapping the image, 50% extending outside).
 * Middle card moves to top, bottom card moves to middle, and a new card enters at the bottom.
 */
export function HeroDashboard() {
  const [order, setOrder] = useState<number[]>(() => kpiCards.map((_, i) => i));

  useEffect(() => {
    const id = setInterval(() => {
      if (!document.hidden) {
        setOrder((prev) => [...prev.slice(1), prev[0]]);
      }
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const visibleCards = order.slice(0, 3);

  return (
    <div
      className="relative flex flex-col gap-3.5 sm:gap-6"
      aria-label="Live hotel KPI cards"
      role="region"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {visibleCards.map((cardIdx, slotIdx) => {
          const card = kpiCards[cardIdx];
          const Icon = card.icon;
          const isMiddle = slotIdx === 1;

          return (
            <motion.div
              key={card.id}
              layout
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -60,
                scale: 0.94,
              }}
              transition={{
                layout: { type: "spring", stiffness: 260, damping: 26 },
                opacity: { duration: 0.28 },
                scale: { duration: 0.28 },
              }}
              onClick={() => setOrder((prev) => [...prev.slice(1), prev[0]])}
              className={cn(
                "cursor-pointer rounded-[20px] sm:rounded-[24px] border bg-card/95 p-3.5 backdrop-blur-xl transition-all select-none sm:p-4.5",
                isMiddle
                  ? "border-primary/30 shadow-[0_20px_46px_-12px_rgba(9,9,11,0.18)] ring-2 ring-primary/35 lg:scale-[1.03]"
                  : "border-border shadow-[0_14px_32px_-12px_rgba(9,9,11,0.12)] lg:scale-[0.98]",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={cn(
                      "grid size-8.5 sm:size-9 shrink-0 place-items-center rounded-xl text-white shadow-2xs",
                      isMiddle ? "bg-primary" : "bg-foreground text-background",
                    )}
                  >
                    <Icon className="size-4 sm:size-4.5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-[13.5px] sm:text-[14.5px] font-semibold tracking-tight text-foreground">
                      {card.label}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[10.5px] sm:text-[11px] font-semibold text-primary">
                      <span className="size-1.5 rounded-full bg-primary" aria-hidden />
                      {card.badge}
                    </span>
                  </div>
                </div>

                <p className="shrink-0 text-[16px] sm:text-[19px] leading-none font-semibold tracking-tight text-foreground">
                  {card.headline}
                </p>
              </div>

              <div className="mt-2.5 sm:mt-3 grid grid-cols-3 gap-1.5 sm:gap-2">
                {card.stats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-xl border border-border bg-secondary px-2 py-1.5 sm:px-2.5 sm:py-2"
                  >
                    <p className="truncate text-[10px] sm:text-[10.5px] font-medium text-muted-foreground">{st.label}</p>
                    <p
                      className={cn(
                        "mt-0.5 truncate text-[11.5px] sm:text-[12.5px] font-semibold",
                        st.tone === "brand" && "text-primary",
                        st.tone === "gold" && "text-secondary-foreground",
                        st.tone === "success" && "text-emerald-700",
                        (!st.tone || st.tone === "default") && "text-foreground",
                      )}
                    >
                      {st.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
