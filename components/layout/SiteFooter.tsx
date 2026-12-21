import Link from "next/link";
import { ArrowRight } from "lucide-react";

const productLinks = [
  { label: "Features", href: "/#features" },
  { label: "Financial insights", href: "/#financial-insights" },
  { label: "Member stories", href: "/#testimonials" },
] as const;

const resourceLinks = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Security & privacy", href: "/#security-privacy" },
  { label: "Frequently asked questions", href: "/#faq" },
] as const;

const currentYear = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 bg-card text-card-foreground">
      <div className="mx-auto max-w-[1280px] px-6 pb-6 pt-12 sm:pb-8 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1.15fr] lg:gap-12">
          <div className="max-w-[360px]">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-[22px] font-extrabold tracking-[-0.04em] text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Spendlee
            </Link>
            <p className="mt-3 text-[15px] leading-6 text-muted-foreground">
              A calmer way to record your finances, understand your habits, and
              plan what comes next.
            </p>
            <p className="mt-4 text-[14px] font-semibold text-foreground">
              Built for a better relationship with money.
            </p>
          </div>

          <FooterLinkGroup title="Product" links={productLinks} />
          <FooterLinkGroup title="Learn & support" links={resourceLinks} />

          <div className="rounded-[16px] border border-border bg-secondary/60 p-5 sm:col-span-2 lg:col-span-1">
            <h2 className="text-[16px] font-semibold text-foreground">
              Make your next move with clarity.
            </h2>
            <p className="mt-2 text-[14px] leading-5 text-muted-foreground">
              See how Spendlee can help you bring your money into better focus.
            </p>
            <Link
              href="/#get-started"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Explore Spendlee
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border/80 pt-5 text-[12px] leading-5 text-muted-foreground sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Spendlee is a financial record-keeping and planning platform, not a
            bank or payment service. It does not hold or move funds.
          </p>
          <p className="shrink-0">
            © {currentYear} Spendlee. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-[14px] font-semibold text-foreground">{title}</h2>
      <ul className="mt-3 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-11 items-center text-[14px] text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
