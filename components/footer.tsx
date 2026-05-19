import Link from "next/link";
import { Logo } from "@/components/logo";
import { Container } from "@/components/container";
import { company } from "@/lib/content";

/**
 * Footer. Brand block on the left, three navigation columns on the right.
 * Bottom bar carries the copyright, an Arabic epigraph, and the legal links.
 * Locations now sit on their own row to avoid the inline bullet wrapping
 * that was breaking on narrow screens.
 */

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="relative border-t border-border-default"
      style={{ background: "var(--color-canvas)" }}
    >
      <Container size="wide" className="py-14 md:py-18">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <Logo size="lg" />
            <p className="mt-6 text-foreground/70 max-w-md text-balance leading-relaxed">
              {company.description}
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs text-foreground/45 uppercase tracking-[0.06em]">
              {company.locations.map((l) => (
                <li key={l} className="flex items-center gap-2">
                  <span className="size-1 rounded-full bg-accent-default" aria-hidden />
                  {l}
                </li>
              ))}
            </ul>
          </div>

          <FooterCol
            title="Practice"
            links={[
              { href: "/services", label: "Services" },
              { href: "/about", label: "About" },
            ]}
          />
          <FooterCol
            title="Engage"
            links={[
              { href: "/contact", label: "Start a conversation" },
              { href: `mailto:${company.email}`, label: company.email },
              { href: "https://www.linkedin.com/company/qudralabs", label: "LinkedIn", external: true },
            ]}
          />
          <FooterCol
            title="Pillars"
            links={[
              { href: "/services#operations", label: "AI in Operations" },
              { href: "/services#product", label: "AI as a Product" },
              { href: "/services#technology", label: "AI in Technology" },
            ]}
          />
        </div>

        <div className="mt-12 md:mt-14 pt-5 border-t border-border-default flex flex-col md:flex-row md:justify-between md:items-center gap-4 font-mono text-xs text-foreground/45 tracking-[0.04em]">
          <span>© {year} Qudra Labs · All rights reserved</span>
          <span lang="ar" dir="rtl" className="text-foreground/55">
            قدرة · capability
          </span>
          <ul className="flex items-center gap-x-5 gap-y-2 flex-wrap">
            <li>
              <Link
                href="/privacy"
                className="hover:text-accent-default transition-colors"
              >
                Privacy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="hover:text-accent-default transition-colors"
              >
                Terms
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${company.email}`}
                className="hover:text-accent-default transition-colors"
              >
                Press
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string; external?: boolean }[];
}) {
  return (
    <div className="col-span-6 md:col-span-2">
      <h4 className="eyebrow mb-5">{title}</h4>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            {l.external ? (
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground/70 hover:text-accent-default transition-colors"
              >
                {l.label}
              </a>
            ) : (
              <Link
                href={l.href}
                className="text-sm text-foreground/70 hover:text-accent-default transition-colors"
              >
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
