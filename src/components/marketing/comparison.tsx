"use client";

import { Logo } from "@/components/ui/logo";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { Check, X } from "lucide-react";

const rows = [
  ["Reservation visibility", "Spread across channel extranets, spreadsheets and paper", "One reservation list and tape chart for every source"],
  ["Room assignment", "Manual, checked against a separate status board", "Drag-and-drop with overlap and room-status validation"],
  ["OTA distribution", "Availability updated channel by channel", "One inventory designed to propagate to connected channels"],
  ["Guest communication", "Personal phones and separate chat apps", "Template-based messages attached to the reservation"],
  ["Housekeeping coordination", "Calls, radios or paper lists", "Shared room status visible to the front desk"],
  ["Guest profiles", "Re-entered for every stay", "One profile with history, preferences and loyalty tier"],
  ["Restaurant & room service", "Separate POS or handwritten chits", "Orders linked to guest, room and folio"],
  ["Reporting", "Compiled manually from several exports", "Dashboards built from the same operational data"],
  ["Multi-property oversight", "Separate logins per property", "Switch properties from one account"],
];

/** Comparison table — fragmented workflow vs DeskFloow. */
export function Comparison() {
  return (
    <section className="bg-secondary py-20 sm:py-[100px]">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Why unified matters"
          title="Fewer tools. Fewer handoffs. One source of truth."
          lead="A neutral look at the difference between running a hotel on disconnected tools and running it from one connected workspace."
        />

        <Reveal delay={0.08} className="mt-10 sm:mt-12 min-w-0">
          {/* Mobile Stacked Comparison Cards (no horizontal scroll required) */}
          <div className="grid gap-3 md:hidden">
            {rows.map(([area, fragmentedText, unifiedText]) => (
              <div
                key={area}
                className="overflow-hidden rounded-[24px] border border-border bg-card shadow-sm"
              >
                <div className="border-b border-border bg-secondary/60 px-4 py-2.5 text-[13.5px] font-semibold text-foreground">
                  {area}
                </div>
                <div className="flex flex-col gap-2.5 divide-y divide-border p-3.5 text-[13px]">
                  <div className="flex items-start gap-2.5 text-muted-foreground pb-2.5">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-rose-50 text-danger ring-1 ring-rose-200/70">
                      <X className="size-3" strokeWidth={2.75} aria-label="Fragmented limitation" />
                    </span>
                    <div>
                      <span className="block text-[10.5px] font-semibold tracking-wider text-muted-foreground">
                        Fragmented Workflow
                      </span>
                      <span>{fragmentedText}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 font-medium text-foreground">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white shadow-2xs">
                      <Check className="size-3" strokeWidth={2.75} aria-label="Included in DeskFloow" />
                    </span>
                    <div>
                      <span className="block text-[10.5px] font-semibold tracking-wider text-primary">
                        DeskFloow Unified Platform
                      </span>
                      <span>{unifiedText}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop / Tablet Full Comparison Table */}
          <div className="hidden md:block overflow-hidden rounded-[32px] border border-border bg-card shadow-sm">
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full min-w-[680px] border-collapse text-left text-[14.5px]">
                <caption className="sr-only">Fragmented workflows compared with DeskFloow</caption>
                <thead>
                  <tr className="border-b border-border bg-secondary/60">
                    <th scope="col" className="w-[24%] px-6 py-4.5 text-[12.5px] font-semibold tracking-wider text-muted-foreground">
                      Operational Area
                    </th>
                    <th scope="col" className="w-[38%] px-6 py-4.5 text-[12.5px] font-semibold tracking-wider text-muted-foreground">
                      Fragmented Workflow
                    </th>
                    <th scope="col" className="w-[38%] border-l border-border bg-[#6A57FF]/[0.06] px-6 py-4">
                      <div className="flex items-center justify-between gap-2">
                        <Logo height={24} />
                        <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                          Unified Platform
                        </span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {rows.map(([area, fragmentedText, unifiedText]) => (
                    <tr key={area} className="transition-colors hover:bg-secondary/40">
                      <th scope="row" className="px-6 py-4 font-semibold text-foreground align-top">
                        {area}
                      </th>
                      <td className="px-6 py-4 text-muted-foreground align-top leading-relaxed">
                        <span className="flex items-start gap-2.5">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-rose-50 text-danger ring-1 ring-rose-200/70">
                            <X className="size-3" strokeWidth={2.75} aria-label="Fragmented limitation" />
                          </span>
                          <span>{fragmentedText}</span>
                        </span>
                      </td>
                      <td className="border-l border-border bg-[#6A57FF]/[0.03] px-6 py-4 font-medium text-foreground align-top leading-relaxed">
                        <span className="flex items-start gap-2.5">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white shadow-2xs">
                            <Check className="size-3" strokeWidth={2.75} aria-label="Included in DeskFloow" />
                          </span>
                          <span>{unifiedText}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
