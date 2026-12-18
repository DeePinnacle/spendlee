"use client";

import { motion, MotionConfig } from "motion/react";
import {
  Eye,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  MonitorSmartphone,
  ShieldCheck,
} from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Account security",
    description:
      "Your Spendlee sign-in is separate from your bank. Spendlee does not collect bank login credentials or connect to bank accounts.",
    icon: KeyRound,
  },
  {
    number: "02",
    title: "Session management",
    description:
      "Session visibility and sign-out controls are planned so you can manage where you access your account.",
    icon: MonitorSmartphone,
  },
  {
    number: "03",
    title: "Data protection",
    description:
      "Backend safeguards for personal financial records are part of the security work underway as Spendlee is built.",
    icon: Fingerprint,
  },
  {
    number: "04",
    title: "Privacy controls",
    description:
      "Spendlee is a record-keeping and planning tool—not a bank. It does not hold your funds or make transactions.",
    icon: Eye,
  },
] as const;

export function SecurityPrivacySection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="security-privacy"
        className="relative isolate overflow-hidden border-t border-border/70 bg-background py-20 md:py-28"
      >
        <div className="pointer-events-none absolute -left-44 top-[-200px] size-[500px] rounded-full border border-border/60" />

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
            className="mx-auto max-w-[760px] text-center"
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-[13px] font-semibold text-primary">
              <span className="size-2 rounded-full bg-success" />
              Security &amp; privacy
            </p>
            <h2 className="text-[38px] font-bold leading-[1.08] tracking-[-0.045em] text-foreground md:text-[50px]">
              Your financial information,
              <span className="block text-primary">treated with care.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[640px] text-[16px] leading-7 text-muted-foreground md:text-[18px]">
              Privacy is a core part of how Spendlee is being built: your
              records are personal, and your financial choices stay yours.
            </p>
          </motion.div>

          <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 xl:gap-24">
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
              className="relative mx-auto order-2 w-full max-w-[470px] overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-card sm:p-8 lg:max-w-none"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full border border-primary/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full border border-primary/10"
              />

              <div className="relative">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-success">
                  Our commitment
                </p>
                <h3 className="mt-3 max-w-[340px] text-[28px] font-bold leading-[1.1] tracking-[-0.035em] text-foreground sm:text-[32px]">
                  Your money records belong to you.
                </h3>
                <p className="mt-3 max-w-[360px] text-[14px] leading-6 text-muted-foreground">
                  Spendlee helps you record and understand your finances. It
                  does not access your bank account or move money for you.
                </p>

                <div className="relative mx-auto mt-8 flex min-h-[230px] max-w-[330px] items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute size-[220px] rounded-full border border-border sm:size-[250px]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute size-[170px] rounded-full border border-border/80 sm:size-[196px]"
                  />
                  <div className="relative grid size-28 place-items-center rounded-[30px] border border-border bg-secondary text-primary shadow-card sm:size-32">
                    <ShieldCheck aria-hidden="true" size={56} strokeWidth={1.5} />
                  </div>
                  <div className="absolute left-0 top-[16%] flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-[12px] font-semibold text-foreground shadow-sm sm:left-2">
                    <LockKeyhole
                      aria-hidden="true"
                      size={15}
                      className="text-primary"
                    />
                    Private records
                  </div>
                  <div className="absolute bottom-[13%] right-0 flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-[12px] font-semibold text-foreground shadow-sm sm:right-1">
                    <Eye
                      aria-hidden="true"
                      size={15}
                      className="text-primary"
                    />
                    Your information
                  </div>
                </div>
              </div>
            </motion.div>

            <ol className="relative order-1 grid gap-2 before:absolute before:bottom-8 before:left-7 before:top-8 before:w-px before:bg-border">
              {principles.map((principle, index) => {
                const Icon = principle.icon;

                return (
                  <motion.li
                    key={principle.number}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.06,
                      ease: [0.2, 0, 0, 1],
                    }}
                    className="relative flex min-h-[112px] items-center gap-4 py-3 sm:gap-5"
                  >
                    <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-border bg-background text-[20px] font-bold text-primary num">
                      {principle.number}
                    </span>
                    <div className="flex min-w-0 flex-1 items-start gap-3 border-b border-border/70 py-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[17px] font-bold leading-6 text-foreground md:text-[19px]">
                          {principle.title}
                        </h3>
                        <p className="mt-2 text-[14px] leading-6 text-muted-foreground md:text-[15px]">
                          {principle.description}
                        </p>
                      </div>
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-[11px] bg-secondary text-primary">
                        <Icon aria-hidden="true" size={17} strokeWidth={1.8} />
                      </span>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          <p className="mt-6 rounded-[12px] border border-border bg-card px-4 py-3 text-center text-[12px] leading-5 text-muted-foreground">
            Account security, session management, and data-protection controls
            are in development. This section describes Spendlee’s principles,
            not active account settings.
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}
