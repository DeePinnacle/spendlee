"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Link from "next/link";
import {
  ArrowRight,
  CircleCheck,
  Menu,
  Play,
  ShieldCheck,
  X,
  WalletCards,
} from "lucide-react";
import { HeroDashboardPreview } from "@/components/sections/HeroDashboardPreview";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Insights", href: "#financial-insights" },
  { label: "Security", href: "#security-privacy" },
  { label: "FAQs", href: "#faq" },
] as const;

export function HeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("[data-menu-close]")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusableElements = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuButton?.focus();
    };
  }, [isMenuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate flex min-h-screen flex-col overflow-hidden bg-background">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-[-430px] size-[780px] -translate-x-1/2 rounded-full bg-secondary/55" />
          <div className="absolute bottom-[-280px] right-[-170px] size-[520px] rounded-full border border-border/70" />
        </div>

        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-20 w-full max-w-[1280px] shrink-0 items-center justify-between px-6 lg:px-8"
        >
          <Link
            href="/"
            aria-label="Spendlee home"
            className="flex items-center gap-2 text-[22px] font-extrabold tracking-[-0.04em] text-primary"
          >
            <span className="grid size-9 place-items-center rounded-[11px] bg-primary text-primary-foreground">
              <WalletCards aria-hidden="true" size={19} strokeWidth={2} />
            </span>
            Spendlee
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[14px] font-semibold text-foreground/75 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="#login"
              className="hidden text-[14px] font-semibold text-foreground transition-colors hover:text-primary sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="#get-started"
              className="hidden h-11 items-center gap-2 rounded-full bg-primary px-5 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 lg:inline-flex"
            >
              Get started
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="grid size-11 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 lg:hidden"
            >
              {isMenuOpen ? (
                <X aria-hidden="true" size={20} />
              ) : (
                <Menu aria-hidden="true" size={20} />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              ref={menuRef}
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{ duration: 0.42, ease: [0.2, 0, 0, 1] }}
              style={{ transformOrigin: "top" }}
              className="fixed inset-0 z-50 flex min-h-screen flex-col overflow-y-auto bg-background lg:hidden"
            >
              <div className="mx-auto flex h-20 w-full max-w-[1280px] shrink-0 items-center justify-between px-6">
                <Link
                  href="/"
                  aria-label="Spendlee home"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2 text-[22px] font-extrabold tracking-[-0.04em] text-primary"
                >
                  <span className="grid size-9 place-items-center rounded-[11px] bg-primary text-primary-foreground">
                    <WalletCards aria-hidden="true" size={19} strokeWidth={2} />
                  </span>
                  Spendlee
                </Link>
                <button
                  type="button"
                  data-menu-close
                  aria-label="Close navigation menu"
                  onClick={() => setIsMenuOpen(false)}
                  className="grid size-11 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <X aria-hidden="true" size={20} />
                </button>
              </div>

              <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-6 pb-12">
                <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Explore Spendlee
                </p>
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        delayChildren: 0.12,
                        staggerChildren: 0.075,
                      },
                    },
                  }}
                  className="flex flex-col"
                >
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      variants={{
                        hidden: { opacity: 0, y: -18 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.32, ease: [0.2, 0, 0, 1] },
                        },
                      }}
                      className="group flex min-h-[68px] items-center justify-between border-b border-border/80 text-[28px] font-bold tracking-[-0.04em] text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:min-h-[76px] sm:text-[36px]"
                    >
                      <span className="flex items-center gap-4">
                        <span className="text-[12px] font-semibold tracking-normal text-muted-foreground">
                          0{index + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        size={20}
                        className="text-primary transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </motion.a>
                  ))}
                </motion.div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[13px] font-medium text-muted-foreground">
                    Take control of your money.
                  </p>
                  <div className='flex flex-row gap-4 sm:flex-row'>
                    <Link
                      href="#get-started"
                      onClick={() => setIsMenuOpen(false)}
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      Login
                      <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                    <Link
                      href="#get-started"
                      onClick={() => setIsMenuOpen(false)}
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      Get started
                      <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center px-6 pb-12 pt-10 text-center md:pt-14 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 flex w-full flex-col items-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-[13px] font-semibold text-foreground shadow-sm">
              <span className="grid size-6 place-items-center rounded-full bg-secondary text-success">
                <CircleCheck aria-hidden="true" size={15} />
              </span>
              Your money, finally in one clear view
            </div>

            <h1 className="max-w-[1080px] text-[42px] font-bold leading-[1.02] tracking-[-0.055em] text-foreground sm:text-[56px] md:text-[72px] lg:text-[80px]">
              <span className="block">Know where your money goes.</span>
              <span className="block text-primary">Make your next move count.</span>
            </h1>

            <p className="mt-6 max-w-[660px] text-[18px] leading-7 text-muted-foreground md:text-[20px] md:leading-8">
              Plan, track, and grow your money with a calm, intelligent workspace built for real life.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#get-started"
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-primary px-7 text-[15px] font-semibold text-primary-foreground transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Start for free
                <span className="grid size-7 place-items-center rounded-full bg-primary-foreground/10">
                  <ArrowRight
                    aria-hidden="true"
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
              <button
                type="button"
                className="inline-flex h-14 items-center gap-3 rounded-full border border-border bg-card px-5 text-[15px] font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span className="grid size-8 place-items-center rounded-full border border-border">
                  <Play aria-hidden="true" size={14} fill="currentColor" />
                </span>
                Watch 90s demo
              </button>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[13px] font-semibold text-muted-foreground">
              <span className="flex items-center gap-2">
                <ShieldCheck aria-hidden="true" size={16} className="text-success" />
                Private by design
              </span>
              <span className="flex items-center gap-2">
                <CircleCheck aria-hidden="true" size={16} className="text-success" />
                Free to start
              </span>
              <span className="flex items-center gap-2">
                <CircleCheck aria-hidden="true" size={16} className="text-success" />
                No card required
              </span>
            </div>
          </motion.div>

          <div className="relative z-10 mt-12 w-full lg:mt-14">
            <HeroDashboardPreview />
          </div>
        </main>

        <footer className="relative z-10 mt-auto h-[72px] shrink-0 border-t border-border/80 bg-background/75">
          <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6 text-[12px] lg:px-8">
            <p className="font-medium text-muted-foreground">
              Built for a better relationship with money.
            </p>
            <p className="flex items-center gap-2 font-semibold text-muted-foreground">
              <span className="size-2 rounded-full bg-success" />
              Your finances, in sync
            </p>
          </div>
        </footer>
      </section>
    </MotionConfig>
  );
}
