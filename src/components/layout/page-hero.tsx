import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function PageHero({
  title,
  lead,
  eyebrow,
  crumbs,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  eyebrow?: string;
  crumbs: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="bg-background px-3 pt-[88px] pb-3 sm:px-6 sm:pt-[92px] sm:pb-6">
      <div className="landica-hero-gradient relative mx-auto max-w-[1440px] overflow-hidden rounded-[24px] sm:rounded-[32px]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_28%_at_50%_0%,rgba(106,87,255,0.28),transparent_72%)]"
          aria-hidden
        />
        <div className="container-x relative pt-10 pb-12 sm:pt-16 sm:pb-20">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-[13px] text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1">
                  <ChevronRight className="size-3.5" aria-hidden />
                  {c.href ? <Link href={c.href} className="hover:text-foreground">{c.label}</Link> : <span aria-current="page" className="font-medium text-foreground">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-5 sm:mt-8 max-w-3xl">
            {eyebrow && <p className="eyebrow [animation:wr_0.6s_ease_both]">{eyebrow}</p>}
            <h1 className="mt-4 text-[34px] leading-[1.06] font-semibold tracking-[-0.035em] text-balance text-foreground sm:text-[58px] [animation:wr_0.8s_0.1s_cubic-bezier(0.22,1,0.36,1)_both]">{title}</h1>
            {lead && <p className="lead mt-4 sm:mt-5 max-w-2xl text-secondary-foreground/80 [animation:wr_0.8s_0.25s_cubic-bezier(0.22,1,0.36,1)_both]">{lead}</p>}
            {children && <div className="mt-6 sm:mt-8 [animation:wr_0.8s_0.4s_cubic-bezier(0.22,1,0.36,1)_both]">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
