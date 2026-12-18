"use client";

import Image from "next/image";
import { motion, MotionConfig } from "motion/react";
import {
  ArrowUpRight,
  BarChart3,
  Landmark,
  LayoutGrid,
  ReceiptText,
  Target,
  WalletCards,
} from "lucide-react";

const leftFeatures = [
  {
    title: "Income and expense tracking",
    description: "Know exactly what comes in and where it goes.",
    icon: ReceiptText,
  },
  {
    title: "Transaction management",
    description: "Organize every transfer, payment, and purchase.",
    icon: LayoutGrid,
  },
  {
    title: "Account management",
    description: "Keep all your wallets and accounts in one view.",
    icon: Landmark,
  },
] as const;

const rightFeatures = [
  {
    title: "Budget management",
    description: "Stay ahead of limits and monthly spending.",
    icon: WalletCards,
  },
  {
    title: "Savings goals",
    description: "Turn priorities into measurable progress.",
    icon: Target,
  },
  {
    title: "Reports and analytics",
    description: "Understand trends and improve each month.",
    icon: BarChart3,
  },
] as const;

export function FeaturesSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="features"
        className="relative isolate overflow-hidden border-t border-border/70 bg-background py-20 md:py-28"
      >
        <div className="absolute left-1/2 top-[58%] size-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/60" />
        <div className="absolute left-1/2 top-[58%] size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/50" />
        <div className="absolute left-1/2 top-[58%] size-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/30 blur-2xl" />
        <div className="absolute left-[8%] top-[38%] size-2 rounded-full border border-success/40" />
        <div className="absolute right-[7%] top-[25%] size-2 rounded-full border border-success/35" />
        <div className="absolute bottom-[12%] left-[18%] size-1.5 rounded-full border border-success/60" />
        <div className="absolute bottom-[18%] right-[16%] size-1.5 rounded-full border border-success/60" />
        <div className="absolute left-[50%] top-[19%] h-10 w-px bg-gradient-to-b from-transparent via-border to-transparent" />

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
            className="mx-auto max-w-[680px] text-center"
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-[13px] font-semibold text-primary">
              <span className="size-2 rounded-full bg-success" />
              Powerful tools, one calm view
            </p>
            <h2 className="text-[40px] font-bold leading-[1.05] tracking-[-0.045em] text-foreground md:text-[52px]">
              Everything you need to
              <br />
              <span className="text-primary">move money forward.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[620px] text-[16px] leading-7 text-muted-foreground md:text-[18px]">
              Manage income, spending, budgets, savings, and reports from one beautifully simple workspace.
            </p>
          </motion.div>

          <div className="mt-14 grid items-center gap-5 md:grid-cols-[1fr_320px_1fr] md:gap-4 lg:grid-cols-[1fr_380px_1fr] xl:grid-cols-[1fr_420px_1fr] xl:gap-7">
            <div className="grid gap-5">
              {leftFeatures.map((feature, index) => (
                <FeatureCard
                  key={feature.title}
                  feature={feature}
                  index={index}
                  side="left"
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.2, 0, 0, 1] }}
              className="relative mx-auto aspect-[0.39] w-[min(100%,320px)] lg:w-[380px] xl:w-[420px]"
              aria-label="Spendlee mobile app preview"
            >
              <div className="absolute inset-x-8 bottom-[-18px] h-16 rounded-full bg-primary/15 blur-xl" />
              <Image
                src="/features.png"
                alt="Spendlee mobile app preview"
                fill
                sizes="(min-width: 1280px) 420px, (min-width: 1024px) 380px, 320px"
                className="object-contain"
              />
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-10 top-[31%] rounded-[14px] border border-border bg-card px-3 py-2 shadow-[0_12px_30px_rgba(18,60,50,0.14)]"
              >
                <p className="flex items-center gap-1.5 text-[10px] font-bold text-success">
                  <ArrowUpRight aria-hidden="true" size={12} />
                  12.8%
                </p>
              </motion.div>
            </motion.div>

            <div className="grid gap-5">
              {rightFeatures.map((feature, index) => (
                <FeatureCard
                  key={feature.title}
                  feature={feature}
                  index={index}
                  side="right"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

function FeatureCard({
  feature,
  index,
  side,
}: {
  feature: (typeof leftFeatures)[number] | (typeof rightFeatures)[number];
  index: number;
  side: "left" | "right";
}) {
  const Icon = feature.icon;

  return (
    <motion.article
      initial={{ opacity: 0, x: side === "left" ? -18 : 18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.2, 0, 0, 1] }}
      className="group relative min-h-[150px] rounded-[18px] border border-border bg-card p-5 shadow-[0_10px_32px_rgba(18,60,50,0.08)] transition-transform duration-300 hover:-translate-y-1"
    >
      <div
        aria-hidden="true"
        className={`absolute top-1/2 hidden h-px w-8 bg-border lg:block ${
          side === "left" ? "-right-8" : "-left-8"
        }`}
      >
        <span
          className={`absolute top-1/2 size-2 -translate-y-1/2 rounded-full border-2 border-card bg-success ${
            side === "left" ? "-left-1" : "-right-1"
          }`}
        />
      </div>

      <div className="flex items-start gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-[14px] border border-border bg-secondary text-primary">
          <Icon aria-hidden="true" size={19} strokeWidth={1.9} />
        </span>
        <div>
          <h3 className="text-[16px] font-bold leading-6 text-foreground">
            {feature.title}
          </h3>
          <p className="mt-2 text-[14px] leading-5 text-muted-foreground">
            {feature.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
