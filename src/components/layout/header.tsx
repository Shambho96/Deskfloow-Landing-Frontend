"use client";

import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { useTheme } from "@/components/layout/providers";
import { mainNav, platformNav } from "@/data/nav";
import { cn } from "@/lib/utils";
import { ArrowRight, ChevronDown, Menu, MessageSquare, Moon, PlayCircle, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type MenuKey = "features" | null;

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<MenuKey>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change, Escape, or outside click.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenu(null);
    setMobile(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setMenu(null), setMobile(false));
    const onClick = (e: MouseEvent) => !navRef.current?.contains(e.target as Node) && setMenu(null);
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const hover = (k: MenuKey) => ({
    onMouseEnter: () => (clearTimeout(closeTimer.current), setMenu(k)),
    onMouseLeave: () => (closeTimer.current = setTimeout(() => setMenu(null), 140)),
  });

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 z-50 flex justify-center pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled ? "top-0 px-0" : "top-3.5 px-3 sm:px-6",
        )}
      >
        <motion.div
          ref={navRef}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
          className={cn(
            "pointer-events-auto relative flex h-[54px] sm:h-[56px] w-full items-center justify-between gap-2 sm:gap-4 lg:gap-5 border border-border bg-white/95 dark:bg-[#09090B]/95 backdrop-blur-md text-foreground shadow-[0_0.8px_0.8px_-0.625px_rgba(38,38,41,0.13),0_2.4px_2.4px_-1.25px_rgba(38,38,41,0.13),0_6.4px_6.4px_-1.875px_rgba(38,38,41,0.13),0_20px_20px_-2.5px_rgba(38,38,41,0.13)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled
              ? "max-w-full rounded-none border-x-0 border-t-0 px-4 sm:px-8"
              : "max-w-[860px] rounded-[28px] p-1.5 pl-3 sm:p-2 sm:pl-4",
          )}
        >
          <Link href="/" aria-label="DeskFloow home" className="flex items-center shrink-0 transition-opacity hover:opacity-90">
            <Logo height={28} className="sm:hidden" priority />
            <Logo height={36} className="hidden sm:inline-flex" priority />
          </Link>

          {/* Desktop Primary Navigation with Landica spring hover pill */}
          <nav
            aria-label="Primary"
            className="hidden shrink-0 items-center gap-1 lg:flex"
            onMouseLeave={() => setHoveredNav(null)}
          >
            <div
              className="relative"
              onMouseEnter={() => {
                clearTimeout(closeTimer.current);
                setMenu("features");
                setHoveredNav("features");
              }}
              onMouseLeave={hover("features").onMouseLeave}
            >
              <Link
                href="/features"
                aria-expanded={menu === "features"}
                aria-controls="mega-features"
                className={cn(
                  "relative z-10 flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[14px] font-medium text-foreground/75 transition-colors duration-200 hover:text-foreground",
                  (menu === "features" || pathname.startsWith("/features")) && "text-foreground font-semibold",
                )}
              >
                {(hoveredNav === "features" || menu === "features") && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
                    className="absolute inset-0 -z-10 rounded-full bg-foreground/10"
                  />
                )}
                Features <ChevronDown className={cn("size-3.5 transition-transform duration-200", menu === "features" && "rotate-180")} />
              </Link>
            </div>

            {mainNav.map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onMouseEnter={() => setHoveredNav(l.href)}
                  className={cn(
                    "relative z-10 shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[14px] font-medium text-foreground/75 transition-colors duration-200 hover:text-foreground",
                    active && "text-foreground font-semibold",
                  )}
                >
                  {hoveredNav === l.href && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
                      className="absolute inset-0 -z-10 rounded-full bg-foreground/10"
                    />
                  )}
                  {active && hoveredNav !== l.href && (
                    <span className="absolute inset-0 -z-10 rounded-full bg-foreground/8" aria-hidden />
                  )}
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster: Theme Toggle + Book a Demo */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileTap={{ scale: 0.9 }}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-secondary text-foreground/85 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </motion.button>
            <ButtonLink
              href="/book-demo"
              variant="primary"
              size="sm"
              className="h-10 shrink-0 whitespace-nowrap px-4 text-[13.5px] font-semibold"
            >
              Book a Demo <ArrowRight className="size-3.5" />
            </ButtonLink>
          </div>

          {/* Mobile Navbar Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileTap={{ scale: 0.9 }}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="grid size-9 sm:size-10 shrink-0 place-items-center rounded-full border border-border bg-secondary text-foreground/85 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </motion.button>
            <ButtonLink
              href="/book-demo"
              variant="primary"
              size="sm"
              className="hidden min-[480px]:inline-flex h-9 shrink-0 whitespace-nowrap px-3 text-[12.5px] font-semibold"
            >
              Book a Demo
            </ButtonLink>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.1 }}
              className={cn(
                "grid size-9 sm:size-10 shrink-0 place-items-center rounded-full border border-border bg-secondary transition-colors duration-200 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                mobile ? "text-muted-foreground" : "text-foreground",
              )}
              onClick={() => setMobile((prev) => !prev)}
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
            >
              {mobile ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
            </motion.button>
          </div>

          {/* Mega Menu Dropdown for Features */}
          <AnimatePresence>
            {menu === "features" && (
              <motion.div
                id="mega-features"
                {...hover("features")}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                className="absolute left-1/2 top-full hidden w-[min(1100px,94vw)] -translate-x-1/2 pt-3 lg:block"
              >
                <div className="w-full">
                  <div className="grid grid-cols-[1fr_290px] overflow-hidden rounded-[28px] border border-border bg-card text-card-foreground shadow-2xl">
                    <div className="grid grid-cols-3 gap-1.5 p-4">
                      {platformNav.map((n) => (
                        <Link
                          key={n.label}
                          href={n.href}
                          onClick={() => setMenu(null)}
                          className="group flex gap-3.5 rounded-2xl p-3 transition hover:bg-secondary"
                        >
                          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                            <n.icon className="size-4.5" />
                          </span>
                          <span>
                            <span className="block text-[14px] font-semibold text-card-foreground">{n.label}</span>
                            <span className="block text-[12.5px] leading-snug text-muted-foreground">{n.description}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link
                      href="/book-demo"
                      className="group relative flex flex-col justify-end overflow-hidden p-6 text-white"
                      style={{ background: "radial-gradient(100% 100% at 89.1% 14.6%, #4F38FF 0%, #09090B 100%)" }}
                    >
                      <PlayCircle className="relative mb-auto size-8 text-white/90" />
                      <p className="relative text-[18px] font-semibold tracking-tight">Experience DeskFloow</p>
                      <p className="relative mt-1 text-[13px] text-white/75 leading-relaxed">
                        Schedule a 1-on-1 personalized walkthrough configured for your property and channel mix.
                      </p>
                      <span className="relative mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-white">
                        Book a guided demo <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </header>

      {/* Mobile Drawer rendered outside header for reliable full-viewport positioning */}
      <AnimatePresence>
        {mobile && (
          <>
            <motion.div
              className="fixed inset-0 z-[70] bg-[#09090B]/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobile(false)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-[80] flex h-[100dvh] w-[min(360px,88vw)] flex-col border-l border-border bg-card text-card-foreground shadow-2xl lg:hidden"
            >
              <div className="flex h-[66px] shrink-0 items-center justify-between border-b border-border px-4 sm:px-5">
                <Link href="/" onClick={() => setMobile(false)} aria-label="DeskFloow home">
                  <Logo height={30} />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobile(false)}
                  className="grid size-9 place-items-center rounded-full border border-border bg-secondary text-foreground transition hover:bg-muted"
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5 space-y-5">
                <div>
                  <p className="mb-2 px-2 text-[11px] font-semibold tracking-widest text-muted-foreground">
                    Pages
                  </p>
                  <div className="grid gap-1">
                    {[
                      { label: "Home", href: "/" },
                      { label: "All Features", href: "/features" },
                      ...mainNav,
                    ].map((l) => {
                      const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                      return (
                        <Link
                          key={l.href + l.label}
                          href={l.href}
                          onClick={() => setMobile(false)}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-semibold transition",
                            active
                              ? "bg-primary/10 text-primary"
                              : "text-foreground/85 hover:bg-secondary hover:text-foreground",
                          )}
                        >
                          <span>{l.label}</span>
                          <ArrowRight className={cn("size-4", active ? "text-primary" : "text-muted-foreground/50")} />
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-2 px-2 text-[11px] font-semibold tracking-widest text-muted-foreground">
                    Platform Modules
                  </p>
                  <div className="grid gap-1">
                    {platformNav.map((n) => (
                      <Link
                        key={n.label}
                        href={n.href}
                        onClick={() => setMobile(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium text-foreground/85 transition hover:bg-secondary hover:text-foreground"
                      >
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                          <n.icon className="size-4" />
                        </span>
                        <span className="truncate">{n.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid shrink-0 gap-2 border-t border-border bg-secondary/60 p-4 sm:p-5">
                <ButtonLink
                  href="/book-demo"
                  variant="primary"
                  onClick={() => setMobile(false)}
                  className="w-full"
                >
                  Book a Guided Demo <ArrowRight className="size-4" />
                </ButtonLink>
                <ButtonLink
                  href="/contact"
                  variant="secondary"
                  onClick={() => setMobile(false)}
                  className="w-full"
                >
                  <MessageSquare className="size-4" /> Contact Us
                </ButtonLink>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
