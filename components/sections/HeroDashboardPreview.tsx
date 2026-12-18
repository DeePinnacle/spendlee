"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChevronDown,
  CircleCheck,
  CreditCard,
  Ellipsis,
  FileText,
  LayoutDashboard,
  PiggyBank,
  ReceiptText,
  Settings2,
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

const cashFlowData = [
  { month: "Jul", income: 620000, expenses: 410000 },
  { month: "Aug", income: 740000, expenses: 460000 },
  { month: "Sep", income: 690000, expenses: 520000 },
  { month: "Oct", income: 810000, expenses: 490000 },
  { month: "Nov", income: 780000, expenses: 560000 },
  { month: "Dec", income: 860000, expenses: 510000 },
];

const activity = [
  { title: "Monthly salary", category: "Income · Salary", date: "Today, 9:42 AM", amount: "+₦420,000", income: true },
  { title: "Grocery shopping", category: "Expense · Food", date: "Yesterday", amount: "−₦18,400", income: false },
  { title: "Electricity token", category: "Expense · Utilities", date: "12 Dec 2026", amount: "−₦25,000", income: false },
];

const spendingCategories = [
  { name: "Food & groceries", amount: "₦68,000", percent: 35, className: "bg-primary" },
  { name: "Transport", amount: "₦41,000", percent: 23, className: "bg-[var(--chart-expense)]" },
  { name: "Utilities", amount: "₦32,000", percent: 18, className: "bg-[var(--chart-transfer)]" },
  { name: "Shopping", amount: "₦24,000", percent: 13, className: "bg-[var(--chart-savings)]" },
];

export function HeroDashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.12, ease: [0.2, 0, 0, 1] }}
      className="mx-auto max-w-[1160px] overflow-hidden rounded-[24px] border border-border bg-card text-left shadow-card md:rounded-[28px]"
      aria-label="Spendlee dashboard preview with example data"
    >
      <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Wallet aria-hidden="true" size={17} />
          </span>
          <div>
            <p className="text-[12px] font-bold text-foreground">Spendlee workspace</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">Dashboard · Example data</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-[10px] font-semibold text-muted-foreground sm:inline-flex">
            <CalendarDays aria-hidden="true" size={13} />
            Dec 1 – Dec 31, 2026
            <ChevronDown aria-hidden="true" size={12} />
          </span>
          <button
            type="button"
            aria-label="Preview notifications"
            className="grid size-9 place-items-center rounded-lg border border-border bg-background text-muted-foreground"
          >
            <Bell aria-hidden="true" size={15} />
          </button>
          <span className="grid size-9 place-items-center rounded-full bg-secondary text-[10px] font-bold text-primary">AO</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[168px_minmax(0,1fr)]">
        <aside className="hidden border-r border-border bg-background/70 p-4 lg:block">
          <p className="mb-3 px-2 text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
            Workspace
          </p>
          <div className="space-y-1">
            <SidebarItem label="Overview" icon={<LayoutDashboard size={15} />} active />
            <SidebarItem label="Transactions" icon={<ReceiptText size={15} />} />
            <SidebarItem label="Accounts" icon={<CreditCard size={15} />} />
            <SidebarItem label="Budgets" icon={<Wallet size={15} />} />
            <SidebarItem label="Savings goals" icon={<Target size={15} />} />
            <SidebarItem label="Reports" icon={<FileText size={15} />} />
          </div>
          <div className="mt-8 border-t border-border pt-4">
            <SidebarItem label="Settings" icon={<Settings2 size={15} />} />
          </div>
        </aside>

        <div className="min-w-0 bg-background p-3 sm:p-5 lg:p-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[18px] font-bold tracking-tight text-foreground sm:text-[20px]">
                Good morning, Adaora
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Here&apos;s your financial overview for this month.
              </p>
            </div>
            <button
              type="button"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-[10px] font-semibold text-foreground"
            >
              <CalendarDays aria-hidden="true" size={13} />
              This month
              <ChevronDown aria-hidden="true" size={12} />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryCard
              label="Total balance"
              amount="₦842,750"
              note="↑ 12.8% this month"
              icon={<Wallet size={16} />}
              positive
            />
            <SummaryCard
              label="Income"
              amount="₦860,000"
              note="Across 3 entries"
              icon={<ArrowDownLeft size={16} />}
            />
            <SummaryCard
              label="Expenses"
              amount="₦315,650"
              note="Across 18 entries"
              icon={<ArrowUpRight size={16} />}
            />
            <SummaryCard
              label="Savings goals"
              amount="78%"
              note="₦780,000 of ₦1,000,000"
              icon={<PiggyBank size={16} />}
              progress
            />
          </div>

          <div className="mt-3 grid gap-3 xl:grid-cols-[1.45fr_0.85fr]">
            <Panel title="Income vs. expenses" subtitle="Monthly cash flow · NGN">
              <CashFlowChart />
            </Panel>

            <Panel title="Spending breakdown" subtitle="By category · this month">
              <div className="space-y-3.5">
                {spendingCategories.map((category) => (
                  <div key={category.name}>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold text-foreground">{category.name}</span>
                      <span className="text-[10px] font-semibold text-muted-foreground num">{category.amount}</span>
                    </div>
                    <div className="flex h-2 overflow-hidden rounded-full bg-secondary">
                      <div
                        className={`h-full rounded-full ${category.className}`}
                        style={{ width: `${category.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                <span className="text-[10px] font-semibold text-muted-foreground">Total spending</span>
                <span className="text-[12px] font-bold text-foreground num">₦315,650</span>
              </div>
            </Panel>
          </div>

          <div className="mt-3 grid gap-3 xl:grid-cols-[1.45fr_0.85fr]">
            <Panel title="Recent transactions" subtitle="Latest recorded activity">
              <div className="space-y-3">
                {activity.map((item) => (
                  <TransactionRow key={item.title} item={item} />
                ))}
              </div>
            </Panel>

            <Panel title="Budget overview" subtitle="Monthly plan progress">
              <div className="flex items-center justify-between rounded-xl bg-secondary/70 p-3">
                <div>
                  <p className="text-[10px] font-semibold text-secondary-foreground">Budgets on track</p>
                  <p className="mt-1 text-[18px] font-bold text-foreground">3 of 4</p>
                </div>
                <span className="grid size-9 place-items-center rounded-full bg-card text-success">
                  <CircleCheck aria-hidden="true" size={17} />
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between border-b border-border pb-2.5 text-[10px]">
                <span className="font-semibold text-foreground">Food & groceries</span>
                <span className="text-muted-foreground num">₦68,000 / ₦100,000</span>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[10px]">
                <span className="font-semibold text-foreground">Transport</span>
                <span className="font-semibold text-warning">Nearing limit · 82%</span>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SidebarItem({
  label,
  icon,
  active = false,
}: {
  label: string;
  icon: ReactNode;
  active?: boolean;
}) {
  return (
    <div
      className={`flex h-9 items-center gap-2.5 rounded-lg px-2 text-[10px] font-semibold ${
        active ? "bg-secondary text-primary" : "text-muted-foreground"
      }`}
    >
      {icon}
      {label}
    </div>
  );
}

function SummaryCard({
  label,
  amount,
  note,
  icon,
  positive = false,
  progress = false,
}: {
  label: string;
  amount: string;
  note: string;
  icon: ReactNode;
  positive?: boolean;
  progress?: boolean;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-3.5">
      <div className="flex items-center justify-between">
        <span className="grid size-8 place-items-center rounded-lg bg-secondary text-primary">{icon}</span>
        {positive && (
          <span className="text-[9px] font-bold text-success">{note}</span>
        )}
      </div>
      <p className="mt-3 text-[10px] font-semibold text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-[19px] font-bold tracking-tight text-foreground num">{amount}</p>
      {!positive && !progress && (
        <p className="mt-1 text-[9px] text-muted-foreground">{note}</p>
      )}
      {progress && (
        <>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary"
            role="progressbar"
            aria-label="Savings goal progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={78}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 0.78 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="h-full origin-left rounded-full bg-primary"
            />
          </div>
          <p className="mt-1 text-[9px] text-muted-foreground">{note}</p>
        </>
      )}
    </div>
  );
}

function Panel({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-card p-3.5 sm:p-4">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h2 className="text-[11px] font-bold text-foreground">{title}</h2>
          <p className="mt-0.5 text-[9px] text-muted-foreground">{subtitle}</p>
        </div>
        <Ellipsis aria-hidden="true" size={16} className="text-muted-foreground" />
      </div>
      {children}
    </section>
  );
}

function CashFlowChart() {
  return (
    <div>
      <ChartContainer
        ariaLabel="Example monthly income and expenses in Nigerian naira"
        className="w-full"
        style={{ height: 170 }}
      >
        <AreaChart data={cashFlowData} margin={{ top: 6, right: 4, left: -28, bottom: 0 }}>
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
              fontSize: "10px",
            }}
            formatter={(value, name) => [`₦${Number(value).toLocaleString("en-NG")}`, name]}
          />
          <ChartLegend
            verticalAlign="bottom"
            height={22}
            iconType="circle"
            formatter={(value) => (value === "Income" ? "Income" : "Expenses")}
            wrapperStyle={{ fontSize: "9px" }}
          />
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
    </div>
  );
}

function TransactionRow({
  item,
}: {
  item: (typeof activity)[number];
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-2.5 last:border-0 last:pb-0">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
          {item.income ? (
            <ArrowDownLeft aria-hidden="true" size={14} />
          ) : (
            <ArrowUpRight aria-hidden="true" size={14} />
          )}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[10px] font-semibold text-foreground">{item.title}</p>
          <p className="mt-0.5 truncate text-[9px] text-muted-foreground">
            {item.category} · {item.date}
          </p>
        </div>
      </div>
      <p className={`shrink-0 text-[10px] font-bold num ${item.income ? "text-success" : "text-foreground"}`}>
        {item.amount}
      </p>
    </div>
  );
}
