"use client";

import { motion, MotionConfig } from "motion/react";
import {
  ArrowUpRight,
  CircleCheck,
  Landmark,
  LayoutGrid,
  Search,
  Target,
  TrendingDown,
  TrendingUp,
  WalletCards,
} from "lucide-react";

const benefits = [
  "Know where your money goes.",
  "Understand your spending habits.",
  "Stay on top of your budgets.",
  "Build better financial habits.",
];

export function FinancialOverviewSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="financial-overview"
        className="relative overflow-hidden border-t border-border/70 bg-card py-16 md:py-20"
      >
        <div className="absolute bottom-[-170px] left-[-110px] size-[300px] rounded-full border border-border/70" />
        <div className="absolute left-[52%] top-[-280px] size-[480px] rounded-full bg-secondary/35" />

        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 md:grid-cols-[0.78fr_1.22fr] md:gap-8 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 max-w-[520px]"
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-[13px] font-semibold text-primary">
              <span className="size-2 rounded-full bg-success" />
              Financial overview
            </p>

            <h2 className="text-[38px] font-bold leading-[1.05] tracking-[-0.045em] text-foreground md:text-[46px] lg:text-[52px]">
              Your money, with
              <br />
              <span className="text-primary">nothing hidden.</span>
            </h2>

            <p className="mt-6 max-w-[480px] text-[18px] leading-8 text-muted-foreground">
              Spendlee turns everyday spending into a clear picture of where
              you are and what you can do next.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 text-[15px] font-semibold text-foreground"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-success">
                    <CircleCheck aria-hidden="true" size={15} />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>

            <a
              href="#get-started"
              className="mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-[14px] font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              See your overview
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.2, 0, 0, 1] }}
            className="relative"
            aria-label="Spendlee financial overview dashboard"
          >
            <div className="absolute inset-[8%_-3%_-4%_8%] rotate-[2deg] rounded-[24px] border border-border bg-secondary/45" />

            <div className="relative rounded-[24px] border border-border bg-background shadow-[0_18px_50px_rgba(18,60,50,0.09)]">
              <div className="flex h-16 items-center justify-between border-b border-border px-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                    <LayoutGrid aria-hidden="true" size={17} />
                  </span>
                  <div>
                    <p className="text-[13px] font-bold text-foreground">Financial overview</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">December 2026</p>
                  </div>
                </div>
                <div className="hidden h-9 items-center gap-2 rounded-full border border-border bg-card px-3 text-[11px] font-semibold text-muted-foreground sm:flex">
                  <Search aria-hidden="true" size={14} />
                  Search activity
                </div>
              </div>

              <div className="grid gap-4 p-5 md:grid-cols-[1.25fr_0.75fr]">
                <div className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[16px] border border-border bg-card p-4">
                      <div className="flex items-center justify-between">
                        <span className="grid size-9 place-items-center rounded-xl bg-secondary text-primary">
                          <WalletCards aria-hidden="true" size={17} />
                        </span>
                        <span className="flex items-center gap-1 text-[11px] font-bold text-success">
                          <TrendingUp aria-hidden="true" size={13} />
                          12.8%
                        </span>
                      </div>
                      <p className="mt-5 text-[11px] font-semibold text-muted-foreground">Available balance</p>
                      <p className="mt-1 text-[24px] font-bold text-foreground num">₦842,750</p>
                    </div>

                    <div className="rounded-[16px] border border-border bg-card p-4">
                      <div className="flex items-center justify-between">
                        <span className="grid size-9 place-items-center rounded-xl bg-secondary text-primary">
                          <TrendingDown aria-hidden="true" size={17} />
                        </span>
                        <span className="text-[11px] font-bold text-muted-foreground">This month</span>
                      </div>
                      <p className="mt-5 text-[11px] font-semibold text-muted-foreground">Total spending</p>
                      <p className="mt-1 text-[24px] font-bold text-foreground num">₦298,400</p>
                    </div>
                  </div>

                  <div className="rounded-[16px] border border-border bg-card p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[12px] font-semibold text-muted-foreground">Cash flow</p>
                        <p className="mt-1 text-[21px] font-bold text-foreground num">₦544,350</p>
                      </div>
                      <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-bold text-primary">
                        +18% vs Nov
                      </span>
                    </div>

                    <div className="mt-5 flex h-28 items-end gap-2" aria-label="Cash flow chart">
                      {[
                        "h-[44px]",
                        "h-[58px]",
                        "h-[51px]",
                        "h-[72px]",
                        "h-[64px]",
                        "h-[82px]",
                        "h-[76px]",
                        "h-[92px]",
                        "h-[86px]",
                        "h-[104px]",
                        "h-[98px]",
                        "h-[112px]",
                      ].map((heightClass, index) => (
                        <motion.div
                          key={index}
                          initial={{ scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.45, delay: index * 0.025 }}
                          className={`flex-1 origin-bottom rounded-t-[6px] ${heightClass} ${
                            index % 3 === 0 ? "bg-primary/70" : "bg-primary"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="rounded-[16px] border border-border bg-card p-4">
                    <div className="flex items-center justify-between">
                      <span className="grid size-9 place-items-center rounded-xl bg-secondary text-primary">
                        <Target aria-hidden="true" size={17} />
                      </span>
                      <span className="text-[11px] font-bold text-success">On track</span>
                    </div>
                    <p className="mt-5 text-[11px] font-semibold text-muted-foreground">Savings goal</p>
                    <p className="mt-1 text-[28px] font-bold text-foreground num">78%</p>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "78%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.3 }}
                        className="h-full rounded-full bg-primary"
                      />
                    </div>
                  </div>

                  <div className="rounded-[16px] border border-border bg-card p-4">
                    <div className="flex items-center justify-between">
                      <span className="grid size-9 place-items-center rounded-xl bg-secondary text-primary">
                        <Landmark aria-hidden="true" size={17} />
                      </span>
                      <CircleCheck aria-hidden="true" size={16} className="text-success" />
                    </div>
                    <p className="mt-5 text-[11px] font-semibold text-muted-foreground">Budget status</p>
                    <p className="mt-1 text-[15px] font-bold text-foreground">3 of 4 budgets healthy</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
