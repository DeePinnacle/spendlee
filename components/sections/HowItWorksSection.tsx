"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig } from "motion/react";
import {
  Check,
  Eye,
  LockKeyhole,
  Mail,
  Plus,
  TrendingDown,
  WalletCards,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create your Spendlee account.",
    description:
      "Sign up with your email and password to open your Spendlee workspace.",
    visual: <AccountCreationVisual />,
  },
  {
    number: "02",
    title: "Add your accounts and transactions.",
    description:
      "Set up the accounts you track, then record income, expenses, and transfers in one place.",
    visual: <AccountsTransactionsVisual />,
  },
  {
    number: "03",
    title: "Track, plan and improve your finances.",
    description:
      "Review your activity, stay on top of budgets, and spot ways to make progress toward your goals.",
    visual: <FinanceOverviewVisual />,
  },
] satisfies {
  number: string;
  title: string;
  description: string;
  visual: ReactNode;
}[];

export function HowItWorksSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="how-it-works"
        className="border-t border-border/70 bg-background py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
            className="mx-auto max-w-[700px] text-center"
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-[13px] font-semibold text-primary">
              <span className="size-2 rounded-full bg-success" />
              How it works
            </p>
            <h2 className="text-[38px] font-bold leading-[1.08] tracking-[-0.045em] text-foreground md:text-[50px]">
              A clearer view of your money,
              <span className="block text-primary">one step at a time.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[610px] text-[16px] leading-7 text-muted-foreground md:text-[18px]">
              Bring your accounts and activity together, then use what you learn
              to plan your next move.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3 xl:gap-7">
            {steps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.2, 0, 0, 1],
                }}
                className="rounded-[20px] border border-border bg-card p-4 shadow-card sm:p-5 md:last:col-span-2 md:last:mx-auto md:last:w-1/2 xl:last:col-span-1 xl:last:mx-0 xl:last:w-full"
              >
                <div
                  aria-hidden="true"
                  className="h-[270px] overflow-hidden rounded-[16px] border border-border bg-secondary/35 p-3 sm:p-4 lg:h-[280px]"
                >
                  {step.visual}
                </div>

                <div className="mt-5 flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-secondary text-[13px] font-bold text-primary num">
                    {step.number}
                  </span>
                  <div className="pt-0.5">
                    <h3 className="text-[18px] font-bold leading-6 text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* <p className="mt-5 text-right text-[12px] font-medium text-muted-foreground">
            Interface previews · Example data for illustration
          </p> */}
        </div>
      </section>
    </MotionConfig>
  );
}

function AccountCreationVisual() {
  return (
    <div className="flex h-full flex-col rounded-[12px] border border-border bg-card p-3 sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[13px] font-bold text-foreground">Create your account</p>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-semibold text-secondary-foreground">
          Step 1 of 3
        </span>
      </div>

      <div className="space-y-2">
        <FormField label="Email address" icon={<Mail aria-hidden="true" size={14} />}>
          you@example.com
        </FormField>
        <FormField label="Password" icon={<LockKeyhole aria-hidden="true" size={14} />}>
          <span className="tracking-[0.16em]">••••••••••</span>
          <Eye aria-hidden="true" size={14} />
        </FormField>
      </div>

      <div className="mt-auto pt-2">
        <div className="flex h-9 items-center justify-center rounded-[9px] bg-primary text-[12px] font-semibold text-primary-foreground">
          Create account
        </div>
        <p className="mt-2 text-center text-[10px] text-muted-foreground">
          Already have an account? <span className="font-semibold text-primary">Log in</span>
        </p>
      </div>
    </div>
  );
}

function FormField({
  label,
  icon,
  children,
}: {
  label: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="mb-1 text-[10px] font-semibold text-muted-foreground">{label}</p>
      <div className="flex h-8 items-center justify-between gap-2 rounded-[8px] border border-border bg-background px-2.5 text-[11px] text-foreground">
        <span className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 text-muted-foreground">{icon}</span>
          {children}
        </span>
      </div>
    </div>
  );
}

function AccountsTransactionsVisual() {
  return (
    <div className="flex h-full flex-col gap-2 rounded-[12px] border border-border bg-card p-3 sm:p-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <WalletCards aria-hidden="true" size={16} className="text-primary" />
            <p className="text-[12px] font-bold text-foreground">Accounts</p>
            <span className="text-[10px] text-muted-foreground">2 added</span>
          </div>
          <span className="flex h-7 items-center gap-1 rounded-[8px] bg-secondary px-2 text-[10px] font-semibold text-secondary-foreground">
            <Plus aria-hidden="true" size={12} />
            Add account
          </span>
        </div>
        <div className="mt-2 flex gap-2">
          <AccountChip label="Bank account" />
          <AccountChip label="Cash wallet" />
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col rounded-[10px] border border-border bg-background p-2 sm:p-2.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[12px] font-bold text-foreground">New transaction</p>
          <span className="rounded-full bg-secondary px-2 py-1 text-[10px] font-semibold text-secondary-foreground">
            Expense
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 rounded-[8px] border border-border bg-card px-2.5 py-1.5">
          <span className="text-[10px] text-muted-foreground">Amount</span>
          <span className="text-[14px] font-bold text-foreground num">₦18,400</span>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="text-[10px] text-muted-foreground">Category</span>
          <span className="text-[10px] font-semibold text-foreground">Food &amp; groceries</span>
        </div>
        <div className="mt-auto flex h-7 items-center justify-center rounded-[8px] bg-primary text-[10px] font-semibold text-primary-foreground">
          Save transaction
        </div>
      </div>
    </div>
  );
}

function AccountChip({ label }: { label: string }) {
  return (
    <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[8px] border border-border bg-background px-2 py-1.5 text-[10px] font-medium text-foreground">
      <Check aria-hidden="true" size={12} className="shrink-0 text-success" />
      <span className="truncate">{label}</span>
    </span>
  );
}

function FinanceOverviewVisual() {
  return (
    <div className="flex h-full flex-col gap-2.5 rounded-[12px] border border-border bg-card p-3 sm:p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-[9px] bg-secondary text-primary">
            <WalletCards aria-hidden="true" size={15} />
          </span>
          <div>
            <p className="text-[12px] font-bold text-foreground">Financial overview</p>
            <p className="text-[10px] text-muted-foreground">Example data · NGN</p>
          </div>
        </div>
        <span className="rounded-full border border-border px-2 py-1 text-[10px] font-medium text-muted-foreground">
          This month
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <FinanceMetric label="Income" value="₦860,000" />
        <FinanceMetric label="Expenses" value="₦315,650" />
      </div>

      <div className="space-y-2">
        <PlanProgress label="Food budget" detail="68% used" value={68} />
        <PlanProgress label="Savings goal" detail="64% saved" value={64} />
      </div>

      <div className="mt-auto flex items-center gap-2 rounded-[9px] bg-secondary/70 px-2.5 py-2">
        <TrendingDown aria-hidden="true" size={15} className="shrink-0 text-success" />
        <p className="text-[10px] font-semibold text-secondary-foreground">
          Transport spending is down
          <span className="ml-1 font-medium text-muted-foreground">· Sample insight</span>
        </p>
      </div>
    </div>
  );
}

function FinanceMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[8px] border border-border bg-background px-2.5 py-2">
      <p className="text-[10px] text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-[13px] font-bold text-foreground num">{value}</p>
    </div>
  );
}

function PlanProgress({
  label,
  detail,
  value,
}: {
  label: string;
  detail: string;
  value: number;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <p className="text-[10px] font-semibold text-foreground">{label}</p>
        <p className="text-[10px] font-medium text-muted-foreground">{detail}</p>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
