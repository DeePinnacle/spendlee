"use client";

import { motion, MotionConfig } from "motion/react";
import {
  ArrowDownRight,
  BarChart3,
  Home,
  ReceiptText,
  WalletCards,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
} from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from "@/components/ui/chart";

const insights = [
  {
    number: "01",
    title: "Spending breakdowns",
    description:
      "See how your recorded spending is divided across categories and where most of it goes.",
  },
  {
    number: "02",
    title: "Monthly income versus expenses",
    description:
      "Compare what you recorded as income with your expenses to understand your monthly cash flow.",
  },
  {
    number: "03",
    title: "Budget progress",
    description:
      "Check how much of each budget is used and what remains before reaching your limit.",
  },
  {
    number: "04",
    title: "Financial trends",
    description:
      "Spot changes in your spending over time and use those patterns to build better habits.",
  },
] as const;

const spendingCategories = [
  { name: "Food", value: 34, fill: "var(--chart-1)" },
  { name: "Bills", value: 28, fill: "var(--chart-2)" },
  { name: "Transport", value: 20, fill: "var(--chart-3)" },
  { name: "Other", value: 18, fill: "var(--chart-4)" },
];

const monthlyComparison = [
  { month: "Oct", income: 720000, expenses: 495000 },
  { month: "Nov", income: 780000, expenses: 560000 },
  { month: "Dec", income: 860000, expenses: 515000 },
];

export function FinancialInsightsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="financial-insights"
        className="relative isolate overflow-hidden border-t border-border/70 bg-card py-20 md:py-28"
      >
        <div className="pointer-events-none absolute -right-52 top-[-210px] size-[560px] rounded-full border border-border/60" />

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
            className="mx-auto max-w-[760px] text-center"
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-[13px] font-semibold text-primary">
              <span className="size-2 rounded-full bg-success" />
              Financial insights
            </p>
            <h2 className="text-[38px] font-bold leading-[1.08] tracking-[-0.045em] text-foreground md:text-[50px]">
              Make your transactions
              <span className="block text-primary">tell you more.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[640px] text-[16px] leading-7 text-muted-foreground md:text-[18px]">
              Spendlee turns the records you add into a clearer picture of your
              spending, cash flow, budgets, and trends.
            </p>
          </motion.div>

          <div className="relative mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 xl:gap-24">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[37%] right-[50%] top-1/2 z-0 hidden h-px bg-border lg:block xl:left-[35%] xl:right-[48%]"
            />

            <motion.div
              initial={{ opacity: 0, x: -20, scale: 0.985 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
              className="relative z-10 mx-auto aspect-[0.5] w-[min(100%,340px)] lg:w-[340px] xl:w-[360px]"
              role="group"
              aria-label="Spendlee financial insights dashboard preview"
            >
              <div className="absolute inset-x-8 bottom-[-18px] h-16 rounded-full bg-primary/10 blur-xl" />
              <div className="relative h-full rounded-[44px] border-[9px] border-primary bg-primary p-[3px] shadow-card">
                <div className="relative h-full overflow-hidden rounded-[32px] bg-background p-3 sm:p-4">
                  <PhoneStatusBar />
                  <PhoneHeader />
                  <SpendingBreakdown />
                  <MonthlyComparison />
                  <PhoneBudgetProgress />
                  <PhoneTrend />
                  <PhoneNavigation />
                </div>
              </div>
            </motion.div>

            <ol className="relative z-10 grid gap-4 before:absolute before:bottom-7 before:left-7 before:top-7 before:w-px before:bg-border lg:gap-2 lg:before:bottom-[60px] lg:before:left-7 lg:before:top-[60px]">
              {insights.map((insight, index) => (
                <motion.li
                  key={insight.number}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.07,
                    ease: [0.2, 0, 0, 1],
                  }}
                  className="relative flex min-h-[120px] items-center gap-5 py-3 lg:py-0"
                >
                  <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-border bg-card text-[22px] font-bold text-primary num">
                    {insight.number}
                  </span>
                  <div className="border-b border-border/70 py-4">
                    <h3 className="text-[17px] font-bold leading-6 text-foreground md:text-[19px]">
                      {insight.title}
                    </h3>
                    <p className="mt-2 max-w-[480px] text-[14px] leading-6 text-muted-foreground md:text-[15px]">
                      {insight.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* <p className="mt-5 text-right text-[12px] font-medium text-muted-foreground">
            Phone preview · Example data for illustration
          </p> */}
        </div>
      </section>
    </MotionConfig>
  );
}

function PhoneStatusBar() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-5 items-center justify-between px-1 text-[9px] font-semibold text-foreground"
    >
      <span>9:41</span>
      <span className="absolute left-1/2 h-3 w-16 -translate-x-1/2 rounded-full bg-primary" />
      <span>•••</span>
    </div>
  );
}

function PhoneHeader() {
  return (
    <div className="mt-2 flex items-center justify-between">
      <div>
        <p className="text-[15px] font-bold text-foreground">Insights</p>
        <p className="mt-0.5 text-[10px] text-muted-foreground">
          Your money at a glance
        </p>
      </div>
      <span className="rounded-full border border-border bg-card px-2 py-1 text-[9px] font-semibold text-muted-foreground">
        Dec 2026
      </span>
    </div>
  );
}

function SpendingBreakdown() {
  return (
    <div className="mt-3 rounded-[13px] border border-border bg-card p-3">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[11px] font-bold text-foreground">Spending breakdown</p>
        <span className="text-[9px] font-medium text-muted-foreground">By category</span>
      </div>
      <div className="flex items-center gap-2">
        <ChartContainer
          ariaLabel="Example spending breakdown: Food 34%, bills 28%, transport 20%, and other 18%."
          className="h-[92px] w-[92px] shrink-0"
        >
          <PieChart>
            <Pie
              data={spendingCategories}
              dataKey="value"
              nameKey="name"
              innerRadius={26}
              outerRadius={42}
              paddingAngle={2}
              stroke="var(--card)"
              strokeWidth={2}
              isAnimationActive={false}
            >
              {spendingCategories.map((category) => (
                <Cell key={category.name} fill={category.fill} />
              ))}
            </Pie>
            <ChartTooltip
              contentStyle={{
                backgroundColor: "var(--popover)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                color: "var(--popover-foreground)",
                fontSize: "11px",
              }}
              formatter={(value, name) => [`${value}%`, name]}
            />
          </PieChart>
        </ChartContainer>
        <div className="min-w-0 flex-1 space-y-1.5">
          {spendingCategories.map((category, index) => (
            <div
              key={category.name}
              className="flex items-center justify-between gap-2 text-[9px]"
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={`size-1.5 shrink-0 rounded-full ${
                    index === 0
                      ? "bg-primary"
                      : index === 1
                        ? "bg-warning"
                        : index === 2
                          ? "bg-muted-foreground"
                          : "bg-success"
                  }`}
                />
                <span className="truncate text-muted-foreground">{category.name}</span>
              </span>
              <span className="shrink-0 font-semibold text-foreground num">
                {category.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MonthlyComparison() {
  return (
    <div className="mt-2 rounded-[13px] border border-border bg-card p-3">
      <div className="mb-1 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold text-foreground">
            Income vs. expenses
          </p>
          <p className="text-[9px] text-muted-foreground">Monthly · NGN</p>
        </div>
        <span className="text-[9px] font-semibold text-muted-foreground">
          Last 3 months
        </span>
      </div>
      <ChartContainer
        ariaLabel="Example monthly income and expense comparison in Nigerian naira for October through December."
        className="h-[100px] w-full"
      >
        <BarChart
          data={monthlyComparison}
          margin={{ top: 4, right: 0, left: -24, bottom: 0 }}
          barGap={4}
        >
          <CartesianGrid
            vertical={false}
            stroke="var(--border)"
            strokeDasharray="3 4"
          />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 9 }}
            dy={4}
          />
          <ChartTooltip
            contentStyle={{
              backgroundColor: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              color: "var(--popover-foreground)",
              fontSize: "10px",
            }}
            formatter={(value, name) => [
              `₦${Number(value).toLocaleString("en-NG")}`,
              name === "income" ? "Income" : "Expenses",
            ]}
          />
          <ChartLegend
            verticalAlign="bottom"
            height={18}
            iconType="circle"
            formatter={(value) =>
              value === "income" || value === "Income" ? "Income" : "Expenses"
            }
            wrapperStyle={{ fontSize: "9px" }}
          />
          <Bar
            dataKey="income"
            name="Income"
            fill="var(--chart-income)"
            radius={[3, 3, 0, 0]}
            maxBarSize={18}
            isAnimationActive={false}
          />
          <Bar
            dataKey="expenses"
            name="Expenses"
            fill="var(--chart-expense)"
            radius={[3, 3, 0, 0]}
            maxBarSize={18}
            isAnimationActive={false}
          />
        </BarChart>
      </ChartContainer>
    </div>
  );
}

function PhoneBudgetProgress() {
  return (
    <div className="mt-2 rounded-[13px] border border-border bg-card p-3">
      <div className="mb-1.5 flex items-center justify-between">
        <p className="text-[11px] font-bold text-foreground">Budget progress</p>
        <span className="text-[10px] font-bold text-primary num">68%</span>
      </div>
      <div className="flex items-center justify-between text-[9px] text-muted-foreground">
        <span>Food &amp; groceries</span>
        <span>On track</span>
      </div>
      <div
        role="progressbar"
        aria-label="Example food budget progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={68}
        className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary"
      >
        <div className="h-full w-[68%] rounded-full bg-primary" />
      </div>
    </div>
  );
}

function PhoneTrend() {
  return (
    <div className="mt-2 flex items-center gap-2 rounded-[12px] border border-border bg-card px-3 py-2">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-success">
        <ArrowDownRight aria-hidden="true" size={15} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold text-foreground">Spending trend</p>
        <p className="truncate text-[9px] text-muted-foreground">
          Transport is down compared to last month
        </p>
      </div>
      <span className="flex shrink-0 items-center gap-1 text-[9px] font-bold text-success">
        <ArrowDownRight aria-hidden="true" size={11} />
        8% lower
      </span>
    </div>
  );
}

function PhoneNavigation() {
  const items = [
    { label: "Home", icon: Home, active: false },
    { label: "Activity", icon: ReceiptText, active: false },
    { label: "Budgets", icon: WalletCards, active: false },
    { label: "Insights", icon: BarChart3, active: true },
  ] as const;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-3 bottom-2.5 border-t border-border bg-background pt-2"
    >
      <div className="grid grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className={`flex flex-col items-center gap-1 text-[8px] font-semibold ${
                item.active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon aria-hidden="true" size={14} />
              {item.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}

