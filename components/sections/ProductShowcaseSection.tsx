"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig } from "motion/react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  CreditCard,
  FileBarChart,
  LayoutDashboard,
  MoreHorizontal,
  Target,
  Wallet,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
} from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from "@/components/ui/chart";

const monthlyData = [
  { month: "Jul", income: 620000, expenses: 410000 },
  { month: "Aug", income: 740000, expenses: 460000 },
  { month: "Sep", income: 690000, expenses: 520000 },
  { month: "Oct", income: 810000, expenses: 490000 },
  { month: "Nov", income: 780000, expenses: 560000 },
  { month: "Dec", income: 860000, expenses: 510000 },
];

const transactions = [
  { title: "Monthly salary", category: "Income · Salary", date: "15 Dec", amount: "+₦420,000", income: true },
  { title: "Grocery shopping", category: "Expense · Food", date: "14 Dec", amount: "−₦18,400", income: false },
  { title: "Electricity token", category: "Expense · Utilities", date: "12 Dec", amount: "−₦25,000", income: false },
];

const budgets = [
  { category: "Food & groceries", spent: "₦68,000", limit: "₦100,000", progress: 68, status: "On track" },
  { category: "Transport", spent: "₦41,000", limit: "₦50,000", progress: 82, status: "Nearing limit" },
  { category: "Utilities", spent: "₦32,000", limit: "₦60,000", progress: 53, status: "On track" },
];

export function ProductShowcaseSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="product-showcase"
        className="relative isolate overflow-hidden border-t border-border/70 bg-card py-20 md:py-28"
      >
        <div className="pointer-events-none absolute -right-52 top-[-200px] size-[560px] rounded-full border border-border/60" />
        <div className="pointer-events-none absolute -right-24 top-[-80px] size-[320px] rounded-full bg-secondary/30" />

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
            className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-[680px]">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-[13px] font-semibold text-primary">
                <span className="size-2 rounded-full bg-success" />
                A closer look at Spendlee
              </p>
              <h2 className="text-[40px] font-bold leading-[1.05] tracking-[-0.045em] text-foreground md:text-[52px]">
                Your finances, made
                <br />
                <span className="text-primary">easy to understand.</span>
              </h2>
            </div>
            <p className="max-w-[430px] text-[16px] leading-7 text-muted-foreground md:pb-1 md:text-[17px]">
              Explore the tools that bring your accounts, activity, budgets, and progress into focus.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-12">
            <ShowcaseFrame
              label="01 / Dashboard"
              title="Your whole picture, at a glance."
              className="md:col-span-7"
              delay={0}
            >
              <DashboardMockup />
            </ShowcaseFrame>

            <ShowcaseFrame
              label="02 / Transactions"
              title="Every detail, easy to find."
              className="md:col-span-5"
              delay={0.08}
            >
              <TransactionsMockup />
            </ShowcaseFrame>

            <ShowcaseFrame
              label="03 / Budgets"
              title="A plan that stays in view."
              className="md:col-span-5"
              delay={0.14}
            >
              <BudgetsMockup />
            </ShowcaseFrame>

            <ShowcaseFrame
              label="04 / Reports"
              title="See the patterns behind your spending."
              className="md:col-span-7"
              delay={0.2}
            >
              <ReportsMockup />
            </ShowcaseFrame>
          </div>

          {/* <p className="mt-5 text-right text-[11px] font-medium text-muted-foreground">
            Product previews · Example data for illustration
          </p> */}
        </div>
      </section>
    </MotionConfig>
  );
}

function ShowcaseFrame({
  label,
  title,
  className,
  delay,
  children,
}: {
  label: string;
  title: string;
  className: string;
  delay: number;
  children: ReactNode;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0, 0, 1] }}
      className={`group overflow-hidden rounded-[20px] border border-border bg-card p-4 shadow-card transition-shadow duration-300 hover:shadow-card-hover sm:p-5 ${className}`}
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-success">{label}</p>
          <h3 className="mt-1.5 text-[16px] font-bold leading-6 text-foreground">{title}</h3>
        </div>
        <span className="mt-1 size-2 shrink-0 rounded-full bg-success/70 transition-transform duration-300 group-hover:scale-125" />
      </div>
      <div className="overflow-hidden rounded-[14px] border border-border bg-background">
        {children}
      </div>
    </motion.article>
  );
}

function AppBar({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle: string;
  icon?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
          {icon ?? <LayoutDashboard aria-hidden="true" size={15} />}
        </span>
        <div>
          <p className="text-[11px] font-bold text-foreground">{title}</p>
          <p className="mt-0.5 text-[9px] text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 text-[9px] text-muted-foreground sm:inline-flex">
          <CalendarDays aria-hidden="true" size={11} />
          This month
          <ChevronDown aria-hidden="true" size={10} />
        </span>
        <span className="grid size-7 place-items-center rounded-full bg-secondary text-[9px] font-bold text-primary">AO</span>
      </div>
    </div>
  );
}

function DashboardMockup() {
  return (
    <>
      <AppBar title="Dashboard" subtitle="Good morning, Adaora" />
      <div className="space-y-3 p-3 sm:p-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <CompactMetric label="Total balance" value="₦842,750" icon={<Wallet size={14} />} />
          <CompactMetric label="Income" value="₦860,000" icon={<ArrowDownLeft size={14} />} />
          <CompactMetric label="Expenses" value="₦315,650" icon={<ArrowUpRight size={14} />} />
          <CompactMetric label="Savings goal" value="78%" icon={<Target size={14} />} />
        </div>
        <div className="grid gap-3 sm:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-xl border border-border bg-card p-3">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-foreground">Cash flow</p>
                <p className="mt-0.5 text-[9px] text-muted-foreground">Income and expenses · NGN</p>
              </div>
              <span className="rounded-full bg-secondary px-2 py-1 text-[9px] font-semibold text-secondary-foreground">+12.8%</span>
            </div>
            <TrendChart height={150} showLegend />
          </div>
          <div className="rounded-xl border border-border bg-card p-3">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[10px] font-bold text-foreground">Recent activity</p>
              <MoreHorizontal aria-hidden="true" size={15} className="text-muted-foreground" />
            </div>
            <div className="space-y-3">
              {transactions.slice(0, 2).map((transaction) => (
                <TransactionItem key={transaction.title} transaction={transaction} compact />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function TransactionsMockup() {
  return (
    <>
      <AppBar title="Transactions" subtitle="Review your recent activity" icon={<CreditCard aria-hidden="true" size={15} />} />
      <div className="space-y-2 p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-[10px] text-muted-foreground">
          <span>Search transactions</span>
          <span className="rounded-md bg-secondary px-2 py-1 font-semibold text-secondary-foreground">Filter</span>
        </div>
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.title} transaction={transaction} />
        ))}
        <div className="pt-1 text-center text-[10px] font-semibold text-success">View all transactions</div>
      </div>
    </>
  );
}

function BudgetsMockup() {
  return (
    <>
      <AppBar title="Monthly budgets" subtitle="December · NGN" icon={<Wallet aria-hidden="true" size={15} />} />
      <div className="space-y-3 p-3 sm:p-4">
        {budgets.map((budget) => (
          <div key={budget.category} className="rounded-xl border border-border bg-card p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold text-foreground">{budget.category}</p>
                <p className="mt-1 text-[9px] text-muted-foreground">
                  {budget.spent} <span className="px-1">of</span> {budget.limit}
                </p>
              </div>
              <span className={`text-[9px] font-bold ${budget.progress >= 80 ? "text-warning" : "text-success"}`}>
                {budget.status}
              </span>
            </div>
            <div
              className="mt-2.5 h-2 overflow-hidden rounded-full bg-secondary"
              role="progressbar"
              aria-label={`${budget.category} budget usage`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={budget.progress}
            >
              <div
                className={`h-full rounded-full ${budget.progress >= 80 ? "bg-warning" : "bg-primary"}`}
                style={{ width: `${budget.progress}%` }}
              />
            </div>
          </div>
        ))}
        <div className="flex items-center justify-between rounded-xl bg-secondary/70 px-3 py-2.5 text-[10px]">
          <span className="font-semibold text-secondary-foreground">Budgets on track</span>
          <span className="inline-flex items-center gap-1 font-bold text-success">
            <Check aria-hidden="true" size={12} />
            3 of 4
          </span>
        </div>
      </div>
    </>
  );
}

function ReportsMockup() {
  return (
    <>
      <AppBar title="Reports & insights" subtitle="Understand your money over time" icon={<FileBarChart aria-hidden="true" size={15} />} />
      <div className="grid gap-3 p-3 sm:grid-cols-[1.25fr_0.75fr] sm:p-4">
        <div className="rounded-xl border border-border bg-card p-3">
          <div className="mb-1 flex items-start justify-between">
            <div>
              <p className="text-[10px] font-bold text-foreground">Income vs. expenses</p>
              <p className="mt-0.5 text-[9px] text-muted-foreground">Monthly comparison · NGN</p>
            </div>
            <span className="rounded-md border border-border px-2 py-1 text-[9px] text-muted-foreground">6 months</span>
          </div>
          <TrendChart height={135} showLegend />
        </div>
        <div className="rounded-xl border border-border bg-card p-3">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-foreground">Top categories</p>
              <p className="mt-0.5 text-[9px] text-muted-foreground">Spending this month</p>
            </div>
            <FileBarChart aria-hidden="true" size={15} className="text-primary" />
          </div>
          <div className="space-y-3">
            {[
              ["Food", "₦68,000", "w-[78%]"],
              ["Transport", "₦41,000", "w-[56%]"],
              ["Utilities", "₦32,000", "w-[42%]"],
            ].map(([label, amount, width]) => (
              <div key={label}>
                <div className="mb-1 flex justify-between text-[9px]">
                  <span className="font-semibold text-foreground">{label}</span>
                  <span className="text-muted-foreground num">{amount}</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary">
                  <div className={`h-full rounded-full bg-primary ${width}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function CompactMetric({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-2.5">
      <div className="flex items-center justify-between">
        <span className="text-primary">{icon}</span>
        <ArrowUpRight aria-hidden="true" size={11} className="text-success" />
      </div>
      <p className="mt-2 text-[9px] text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-[13px] font-bold text-foreground num">{value}</p>
    </div>
  );
}

function TransactionItem({
  transaction,
  compact = false,
}: {
  transaction: (typeof transactions)[number];
  compact?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between gap-2 ${compact ? "" : "rounded-lg border border-border bg-card px-2.5 py-2"}`}>
      <div className="flex min-w-0 items-center gap-2">
        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
          {transaction.income ? (
            <ArrowDownLeft aria-hidden="true" size={13} />
          ) : (
            <ArrowUpRight aria-hidden="true" size={13} />
          )}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[9px] font-semibold text-foreground">{transaction.title}</p>
          <p className="mt-0.5 truncate text-[8px] text-muted-foreground">
            {compact ? transaction.date : transaction.category}
          </p>
        </div>
      </div>
      <p className={`shrink-0 text-[9px] font-bold num ${transaction.income ? "text-success" : "text-foreground"}`}>
        {transaction.amount}
      </p>
    </div>
  );
}

function TrendChart({ height, showLegend = false }: { height: number; showLegend?: boolean }) {
  return (
    <ChartContainer
      ariaLabel="Example monthly income and expense comparison in Nigerian naira"
      className="w-full"
      style={{ height }}
    >
      <AreaChart data={monthlyData} margin={{ top: 4, right: 4, left: -26, bottom: showLegend ? 0 : -8 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 4" />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tick={{ fill: "var(--muted-foreground)", fontSize: 9 }}
          dy={6}
        />
        <ChartTooltip
          cursor={false}
          contentStyle={{
            backgroundColor: "var(--popover)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            color: "var(--popover-foreground)",
            fontSize: "11px",
          }}
          formatter={(value, name) => [`₦${Number(value).toLocaleString("en-NG")}`, name]}
        />
        {showLegend && (
          <ChartLegend
            verticalAlign="bottom"
            height={24}
            iconType="circle"
            formatter={(value) =>
              value === "Income" || value === "income" ? "Income" : "Expenses"
            }
            wrapperStyle={{ fontSize: "10px" }}
          />
        )}
        <Area
          type="monotone"
          dataKey="income"
          name="Income"
          stroke="var(--chart-income)"
          fill="var(--chart-income)"
          fillOpacity={0.1}
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
        <Area
          type="monotone"
          dataKey="expenses"
          name="Expenses"
          stroke="var(--chart-expense)"
          fill="var(--chart-expense)"
          fillOpacity={0.06}
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
      </AreaChart>
    </ChartContainer>
  );
}
