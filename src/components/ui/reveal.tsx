"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Landica-matched scroll-reveal animation using onInView spring physics. */
export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
  ...props
}: { children: ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ type: "spring", stiffness: 250, damping: 55, mass: 2.9, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  className,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "inverted";
  className?: string;
  children?: ReactNode;
}) {
  const isInverted = tone === "inverted";
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <span className={cn("eyebrow", isInverted && "border-white/15 bg-white/10 text-white")}>
          {eyebrow}
        </span>
      )}
      <h2 className={cn("h-section mt-4", isInverted ? "text-white" : "text-foreground")}>{title}</h2>
      {lead && <p className={cn("lead mt-4", isInverted && "text-white/70")}>{lead}</p>}
      {children}
    </Reveal>
  );
}
