import { CheckCircle2, CircleDashed, CircleSlash, Sparkles, Ban, LogIn, LogOut, CalendarCheck } from "lucide-react";
import type { HousekeepingStatus, ReservationStatus } from "@/types";
import { cn } from "@/lib/utils";

export const hkMeta: Record<HousekeepingStatus, { label: string; cls: string; dot: string; Icon: typeof CheckCircle2 }> = {
  clean: { label: "Clean", cls: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/25", dot: "bg-emerald-500", Icon: CheckCircle2 },
  cleaning: { label: "Cleaning", cls: "bg-sky-500/10 text-sky-600 dark:text-sky-400 ring-sky-500/25", dot: "bg-sky-500", Icon: Sparkles },
  dirty: { label: "Dirty", cls: "bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-amber-500/25", dot: "bg-amber-500", Icon: CircleDashed },
  "out-of-order": { label: "Out of order", cls: "bg-rose-500/10 text-rose-600 dark:text-rose-400 ring-rose-500/25", dot: "bg-rose-500", Icon: Ban },
};

export const resMeta: Record<ReservationStatus, { label: string; cls: string; block: string; Icon: typeof CheckCircle2 }> = {
  confirmed: { label: "Confirmed", cls: "bg-primary/10 text-primary ring-primary/25", block: "bg-primary text-primary-foreground", Icon: CalendarCheck },
  "checked-in": { label: "Checked in", cls: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/25", block: "bg-emerald-600 text-white", Icon: LogIn },
  "checked-out": { label: "Checked out", cls: "bg-secondary text-muted-foreground ring-border", block: "bg-secondary text-secondary-foreground", Icon: LogOut },
  cancelled: { label: "Cancelled", cls: "bg-rose-500/10 text-rose-600 dark:text-rose-400 ring-rose-500/25", block: "bg-rose-500/20 text-rose-600 dark:text-rose-300", Icon: CircleSlash },
};

/** Status badge: always text + icon, never colour alone. */
export function HkBadge({ status, className }: { status: HousekeepingStatus; className?: string }) {
  const m = hkMeta[status];
  return (
    <span className={cn("chip ring-1 ring-inset", m.cls, className)}>
      <m.Icon className="size-3" aria-hidden />
      {m.label}
    </span>
  );
}

export function ResBadge({ status, className }: { status: ReservationStatus; className?: string }) {
  const m = resMeta[status];
  return (
    <span className={cn("chip ring-1 ring-inset", m.cls, className)}>
      <m.Icon className="size-3" aria-hidden />
      {m.label}
    </span>
  );
}
