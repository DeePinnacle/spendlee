"use client";

import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { ArrowRight, CircleCheck, ShieldCheck } from "lucide-react";

export function CTASection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="get-started"
        aria-labelledby="cta-heading"
        className="border-t border-border/70 bg-background py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
            className="relative isolate overflow-hidden rounded-[24px] bg-primary px-6 py-10 sm:px-10 sm:py-12 lg:rounded-[28px] lg:px-14 lg:py-14"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-48 size-[420px] rounded-full border border-primary-foreground/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-28 size-[260px] rounded-full border border-primary-foreground/10"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
              <div className="max-w-[720px] text-center lg:text-left">
                <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-2 text-[13px] font-semibold text-primary-foreground">
                  <span className="size-2 rounded-full bg-primary-foreground" />
                  A clearer way to manage money
                </p>

                <h2
                  id="cta-heading"
                  className="text-[36px] font-bold leading-[1.08] tracking-[-0.045em] text-primary-foreground sm:text-[44px] md:text-[52px]"
                >
                  Ready for a clearer view of your money?
                </h2>
                <p className="mx-auto mt-5 max-w-[610px] text-[16px] leading-7 text-primary-foreground/80 sm:text-[17px] md:leading-8 lg:mx-0">
                  Bring your accounts, spending, and plans together in one calm
                  workspace—and make your next money decision with more clarity.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[13px] font-semibold text-primary-foreground/90 lg:justify-start">
                  <span className="flex items-center gap-2">
                    <ShieldCheck aria-hidden="true" size={16} />
                    No bank login required
                  </span>
                  <span className="flex items-center gap-2">
                    <CircleCheck aria-hidden="true" size={16} />
                    No card required
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-center gap-3 sm:flex-row lg:min-w-[210px] lg:flex-col">
                <Link
                  href="#features"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary-foreground px-6 text-[14px] font-semibold text-primary transition-colors hover:bg-primary-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  Explore features
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
                <Link
                  href="#how-it-works"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-6 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  How it works
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
