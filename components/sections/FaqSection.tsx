"use client";

import { motion, MotionConfig } from "motion/react";
import { CircleHelp, ShieldCheck } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
  {
    value: "what-is-spendlee",
    question: "What is Spendlee?",
    answer:
      "Spendlee is a personal finance record-keeping and planning platform. It helps you organize your accounts, record income and expenses, follow budgets, and understand your financial habits. Spendlee is not a bank and does not hold or move your money.",
  },
  {
    value: "is-it-free",
    question: "Is Spendlee free?",
    answer:
      "Spendlee is free to get started, with no card required. If paid plans are introduced, the pricing and terms will be shown before you subscribe.",
  },
  {
    value: "multiple-accounts",
    question: "Can I track multiple accounts?",
    answer:
      "Yes. Spendlee is designed to help you keep track of multiple accounts, such as bank accounts, cash, savings, and digital wallets. You record your financial activity yourself; Spendlee does not connect to your bank.",
  },
  {
    value: "multiple-currencies",
    question: "Can I manage different currencies?",
    answer:
      "Spendlee is focused on Nigerian naira (NGN) for now. Multi-currency tracking and reporting are planned for a future release and are not available yet.",
  },
  {
    value: "financial-information-secure",
    question: "Is my financial information secure?",
    answer:
      "Protecting your information is a core design priority. Spendlee does not ask for bank login credentials or connect to bank accounts. Account-security, session-management, and data-protection controls are still in development, so they are not yet available as active account settings.",
  },
  {
    value: "cancel-subscription",
    question: "Can I cancel my subscription?",
    answer:
      "Subscriptions and billing controls are not available yet. If paid plans are introduced, cancellation terms will be clearly explained before you subscribe.",
  },
  {
    value: "connect-bank",
    question: "Do I need to connect my bank account?",
    answer:
      "No. Spendlee does not connect to bank accounts or ask for online banking passwords. You add the accounts you want to track and record activity yourself.",
  },
  {
    value: "move-money",
    question: "Can Spendlee hold or move my money?",
    answer:
      "No. Spendlee is a financial record-management and planning tool, not a bank or payment service. It does not hold funds or make transactions.",
  },
] as const;

export function FaqSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="faq"
        className="relative isolate overflow-hidden border-t border-border/70 bg-card py-20 md:py-28"
      >
        <div className="pointer-events-none absolute -right-48 top-[-200px] size-[500px] rounded-full border border-border/60" />

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
            className="mx-auto max-w-[740px] text-center"
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-[13px] font-semibold text-primary">
              <span className="size-2 rounded-full bg-success" />
              Frequently asked questions
            </p>
            <h2 className="text-[38px] font-bold leading-[1.08] tracking-[-0.045em] text-foreground md:text-[50px]">
              Good questions.
              <span className="block text-primary">Clear answers.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[610px] text-[16px] leading-7 text-muted-foreground md:text-[18px]">
              Get to know how Spendlee works, what’s available, and what’s
              still on the way.
            </p>
          </motion.div>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 xl:gap-20">
            <motion.aside
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
              className="relative mx-auto w-full max-w-[470px] overflow-hidden rounded-[22px] border border-border bg-background p-6 shadow-card sm:p-8 lg:mx-0 lg:max-w-none"
              aria-hidden="true"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full border border-border"
              />
              <div className="relative">
                <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[12px] font-semibold text-primary">
                  <span className="size-1.5 rounded-full bg-success" />
                  Spendlee help
                </p>

                <div className="relative mx-auto mt-8 grid size-40 place-items-center sm:size-48">
                  <span className="absolute inset-0 rounded-full border border-border" />
                  <span className="absolute inset-4 rounded-full border border-border/80" />
                  <span className="relative grid size-28 place-items-center rounded-full border border-border bg-secondary text-primary shadow-card sm:size-32">
                    <CircleHelp aria-hidden="true" size={68} strokeWidth={1.4} />
                  </span>
                  <span className="absolute right-2 top-5 size-3 rounded-full border-2 border-background bg-success" />
                  <span className="absolute bottom-5 left-2 size-2.5 rounded-full border-2 border-background bg-primary/70" />
                </div>

                <div className="mx-auto mt-6 max-w-[340px] text-center">
                  <h3 className="text-[22px] font-bold leading-7 text-foreground">
                    Need a little clarity?
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 text-muted-foreground">
                    Find quick answers about getting started, managing
                    accounts, and what’s coming next.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 rounded-[12px] border border-border bg-card px-4 py-3 text-[13px] font-semibold text-foreground">
                  <ShieldCheck
                    aria-hidden="true"
                    size={16}
                    className="text-success"
                  />
                  Straight answers, in one place
                </div>
              </div>
            </motion.aside>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.2, 0, 0, 1] }}
            >
              <Accordion
                defaultValue={["what-is-spendlee"]}
                className="shadow-card"
              >
                {questions.map((item) => (
                  <AccordionItem key={item.value} value={item.value}>
                    <AccordionTrigger className="min-h-[64px] text-[14px] sm:text-[15px]">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>{item.answer}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              <p className="mt-4 text-[12px] leading-5 text-muted-foreground">
                Some account, security, and billing features are still in
                development. We’ll update these answers as they become
                available.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
