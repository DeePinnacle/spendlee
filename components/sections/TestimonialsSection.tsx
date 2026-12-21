"use client";

import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { ArrowRight, CircleUserRound, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "I can see the full picture without piecing together notes and statements.",
    category: "Spending clarity",
    featured: true,
  },
  {
    quote:
      "Budgeting feels less like a chore and more like a plan I can actually follow.",
    category: "Everyday budgeting",
    featured: false,
  },
  {
    quote:
      "I finally understand where my money goes and what I want to do next.",
    category: "Money habits",
    featured: false,
  },
  {
    quote:
      "Keeping track of my spending feels simpler, calmer, and more consistent.",
    category: "Expense tracking",
    featured: false,
  },
  {
    quote:
      "One clear view helps me make more thoughtful money decisions.",
    category: "Financial planning",
    featured: false,
  },
] as const;

export function TestimonialsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="border-t border-border/70 bg-background py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="rounded-[24px] border border-border/70 bg-secondary/35 px-5 py-8 sm:px-8 sm:py-10 lg:rounded-[28px] lg:px-14 lg:py-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
              className="mb-9 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end"
            >
              <div>
                <h2
                  id="testimonials-heading"
                  className="text-display tracking-[-0.06em] text-foreground"
                >
                  <span className="text-muted-foreground/55">/</span>
                  <span>member stories</span>
                </h2>
                <p className="mt-3 max-w-[560px] text-[14px] leading-6 text-muted-foreground sm:text-[15px]">
                  Illustrative quotes for the design preview. Replace these
                  samples with verified customer feedback before publishing.
                </p>
              </div>

              <Link
                href="#features"
                className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full text-[14px] font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-secondary"
              >
                Explore features
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.07,
                  },
                },
              }}
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[minmax(220px,1fr)_minmax(220px,1fr)]"
            >
              {testimonials.map((testimonial, index) => (
                <motion.article
                  key={testimonial.category}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.45, ease: [0.2, 0, 0, 1] },
                    },
                  }}
                  whileHover={{ y: -3 }}
                  className={`flex min-h-[220px] flex-col rounded-[16px] border border-border p-5 shadow-card sm:p-6 ${
                    testimonial.featured
                      ? "bg-foreground text-background dark:bg-card dark:text-card-foreground lg:row-span-2"
                      : "bg-card text-card-foreground"
                  } ${
                    index === 1
                      ? "lg:col-start-2 lg:row-start-1"
                      : index === 2
                        ? "lg:col-span-2 lg:col-start-3 lg:row-start-1"
                        : index === 3
                          ? "lg:col-span-2 lg:col-start-2 lg:row-start-2"
                          : index === 4
                            ? "lg:col-start-4 lg:row-start-2"
                            : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`grid size-9 shrink-0 place-items-center rounded-full ${
                        testimonial.featured
                          ? "bg-background/10 text-background dark:bg-secondary dark:text-primary"
                          : "bg-secondary text-primary"
                      }`}
                    >
                      <CircleUserRound size={20} strokeWidth={1.7} />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="flex items-center gap-1.5 text-[12px] font-semibold">
                        <span className="flex items-center gap-0.5 text-warning">
                          {Array.from({ length: 5 }, (_, starIndex) => (
                            <Star
                              key={starIndex}
                              aria-hidden="true"
                              size={11}
                              fill="currentColor"
                              strokeWidth={1.5}
                            />
                          ))}
                        </span>
                        <span>Sample feedback</span>
                      </span>
                      <span
                        className={`text-[12px] ${
                          testimonial.featured
                            ? "text-background/70 dark:text-muted-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        Illustrative quote
                      </span>
                    </div>
                  </div>

                  <blockquote
                    className={`mt-5 text-[15px] font-semibold leading-[1.55] tracking-[-0.015em] sm:text-[16px] ${
                      testimonial.featured
                        ? "text-background dark:text-card-foreground"
                        : "text-foreground"
                    }`}
                  >
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>

                  <footer className="mt-auto pt-6">
                    <p className="text-[13px] font-semibold">
                      Sample member
                    </p>
                    <p
                      className={`mt-1 text-[12px] ${
                        testimonial.featured
                          ? "text-background/70 dark:text-muted-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {testimonial.category}
                    </p>
                  </footer>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
