import type { Metadata } from "next";
import { ViewTransition } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/reveal";
import { CtaBand } from "@/components/home/cta-band";
import { NavLink } from "@/components/nav-link";
import { pillars, engagementModels, caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Three pillars of enterprise AI capability: AI in Business Operations, AI as a Product, and AI in Technology. Strategy advisory, custom builds, and transformation programs.",
};

export default function ServicesPage() {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "fade-in",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "fade-out",
      }}
      default="none"
    >
      <article>
        {/* Page header */}
        <section className="pt-12 md:pt-20 pb-12 md:pb-16">
          <Container size="wide">
            <Reveal delay={0.1}>
              <h1
                className="font-display max-w-[18ch] text-balance"
                style={{ fontSize: "var(--text-display-xl)" }}
              >
                The full surface{" "}
                <span style={{ color: "var(--accent)" }}>of enterprise AI.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-12 grid grid-cols-12 gap-x-6 lg:gap-x-10">
                <p className="col-span-12 md:col-span-8 text-lg md:text-xl text-foreground/85 leading-relaxed text-pretty">
                  Our practice spans three pillars and four engagement models.
                  Most clients start in one and expand into the others as the
                  work proves itself.
                </p>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* In-page nav strip. Sticky under the global nav so the pillar
            ladder is reachable without scroll-chasing. */}
        <nav
          aria-label="Pillars"
          className="sticky top-14 md:top-16 z-30 border-y border-border-default backdrop-blur-md"
          style={{ background: "color-mix(in oklab, var(--background) 88%, transparent)" }}
        >
          <Container size="wide">
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 py-3 font-mono text-xs uppercase tracking-[0.08em] text-foreground/65">
              <li className="text-foreground/40">Pillars ·</li>
              {pillars.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#${p.id}`}
                    className="hover:text-accent-default transition-colors"
                  >
                    <span className="text-accent-default mr-2 tabular">
                      {p.eyebrow}
                    </span>
                    {p.title}
                  </a>
                </li>
              ))}
              <li className="ml-auto text-foreground/40">
                <a
                  href="#engagements"
                  className="hover:text-accent-default transition-colors"
                >
                  Engagement models →
                </a>
              </li>
            </ul>
          </Container>
        </nav>

        {/* Pillars */}
        {pillars.map((p) => {
          const related = caseStudies.filter((cs) =>
            (p.relatedCaseSlugs as readonly string[]).includes(cs.slug)
          );
          return (
            <section
              key={p.id}
              id={p.id}
              className="border-t border-border-default scroll-mt-32"
              style={{ paddingBlock: "var(--space-section)" }}
            >
              <Container size="wide">
                <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 gap-y-12 md:gap-y-0">
                  <aside className="col-span-12 md:col-span-4 md:sticky md:top-32 md:self-start">
                    <Reveal>
                      <div className="font-mono text-xs text-accent-default tracking-[0.1em] tabular">
                        PILLAR · {p.eyebrow}
                      </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                      <h2
                        className="mt-6 font-display text-balance"
                        style={{ fontSize: "var(--text-display-md)" }}
                      >
                        {p.title}
                      </h2>
                    </Reveal>
                    <Reveal delay={0.2}>
                      <p className="mt-8 text-foreground/80 leading-relaxed text-lg max-w-md text-pretty">
                        {p.summary}
                      </p>
                    </Reveal>

                    {/* Cross-link the pillar to its proven case files. */}
                    {related.length > 0 && (
                      <Reveal delay={0.25}>
                        <div className="mt-10 border-t border-border-default pt-6">
                          <div className="eyebrow mb-4">Proven in</div>
                          <ul className="space-y-3">
                            {related.map((cs) => (
                              <li key={cs.slug}>
                                <NavLink
                                  href={`/case-studies/${cs.slug}`}
                                  transitionTypes={["nav-forward"]}
                                  className="group flex items-baseline gap-3 text-sm text-foreground/80 hover:text-accent-default transition-colors"
                                >
                                  <span className="font-mono text-xs text-foreground/40 tabular shrink-0">
                                    →
                                  </span>
                                  <span className="leading-snug">
                                    {cs.title}
                                  </span>
                                </NavLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </Reveal>
                    )}
                  </aside>

                  <div className="col-span-12 md:col-span-8 space-y-12">
                    {p.capabilities.map((cap, ci) => (
                      <Reveal key={cap.group} delay={0.1 + ci * 0.06}>
                        <div className="border-t border-border-default pt-8">
                          <h3
                            className="font-display"
                            style={{
                              fontSize: "var(--text-headline-sm)",
                            }}
                          >
                            {cap.group}
                          </h3>
                          <ul className="mt-6 space-y-3">
                            {cap.items.map((item, ii) => (
                              <li
                                key={item}
                                className="flex items-start gap-4 text-foreground/85"
                              >
                                <span className="font-mono text-xs text-accent-default/70 pt-1.5 tabular shrink-0 w-6">
                                  {String(ii + 1).padStart(2, "0")}
                                </span>
                                <span className="leading-relaxed">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </Container>
            </section>
          );
        })}

        {/* Engagement models. */}
        <section
          id="engagements"
          className="border-t border-border-default scroll-mt-32"
          style={{
            paddingBlock: "var(--space-section)",
            background: "var(--color-surface-2)",
          }}
        >
          <Container size="wide">
            <Reveal>
              <div className="eyebrow">How we engage</div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2
                className="mt-8 font-display max-w-[20ch] text-balance"
                style={{ fontSize: "var(--text-display-lg)" }}
              >
                Four ways to{" "}
                <span style={{ color: "var(--accent)" }}>start working together.</span>
              </h2>
            </Reveal>

            {/* Index strip header */}
            <div className="mt-12 border-b border-border-default py-3 grid grid-cols-12 gap-x-6 lg:gap-x-10 text-xs font-mono uppercase tracking-[0.06em] tabular text-foreground/45">
              <div className="col-span-1">#</div>
              <div className="col-span-4">Model</div>
              <div className="col-span-4">Description</div>
              <div className="col-span-2">Duration</div>
              <div className="col-span-1 text-right">Pillars</div>
            </div>

            <StaggerChildren className="border-b border-border-default">
              {engagementModels.map((m, i) => (
                <StaggerItem key={m.title}>
                  <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 py-8 md:py-11 border-t border-border-default">
                    <div className="col-span-1">
                      <span className="font-mono text-xs text-accent-default tracking-[0.1em] tabular">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3
                      className="col-span-12 md:col-span-4 mt-2 md:mt-0 font-display text-balance"
                      style={{ fontSize: "var(--text-headline-md)" }}
                    >
                      {m.title}
                    </h3>
                    <p className="col-span-12 md:col-span-4 mt-3 md:mt-1 text-foreground/75 leading-relaxed text-base max-w-xl text-pretty">
                      {m.description}
                    </p>
                    <div className="col-span-6 md:col-span-2 mt-3 md:mt-1 font-mono text-xs text-foreground/65 tabular">
                      {m.duration}
                    </div>
                    <div className="col-span-6 md:col-span-1 mt-3 md:mt-1 md:text-right font-mono text-xs text-foreground/65 leading-relaxed">
                      {m.pillars.join(" · ")}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>

            <div className="mt-10 flex flex-wrap gap-4">
              <NavLink
                href="/contact"
                transitionTypes={["nav-forward"]}
                className="group inline-flex items-center gap-2 h-11 pl-5 pr-4 bg-foreground text-background text-sm font-medium hover:bg-accent-default transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
              >
                Discuss your engagement
                <ArrowUpRight
                  size={16}
                  className="transition-[transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </NavLink>
            </div>
          </Container>
        </section>

        <CtaBand />
      </article>
    </ViewTransition>
  );
}
