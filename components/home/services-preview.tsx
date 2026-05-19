import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/reveal";
import { NavLink } from "@/components/nav-link";
import { pillars } from "@/lib/content";

/**
 * Services preview, post-impeccable.
 *
 * Each pillar is a full row: chapter mark numeral on the left, title at
 * display scale in the middle, summary + arrow on the right. Hairlines
 * between rows.
 *
 * Headline variation: this section opens with a muted lead-in clause
 * and resolves to full ink, the inverse of ValueProp's accent move,
 * so the home page doesn't repeat the same rhythm.
 */

export function ServicesPreview() {
  return (
    <section
      className="relative border-t border-border-default"
      style={{ paddingBlock: "var(--space-section)" }}
    >
      <Container size="wide">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 mb-10 md:mb-14">
          <div className="col-span-12 md:col-span-3">
            <Reveal>
              <div className="eyebrow">The practice</div>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-9">
            <Reveal delay={0.1}>
              <h2
                className="font-display text-balance"
                style={{ fontSize: "var(--text-display-lg)" }}
              >
                <span className="text-foreground/55">Three pillars.</span>
                <br />
                One firm behind them.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-7 max-w-2xl text-foreground/75 leading-relaxed text-lg text-pretty">
                Senior practitioners, no exceptions. The person who pitches the
                work is the person who delivers it.
              </p>
            </Reveal>
          </div>
        </div>

        <StaggerChildren className="border-t border-border-default">
          {pillars.map((p) => (
            <StaggerItem key={p.id}>
              <NavLink
                href={`/services#${p.id}`}
                transitionTypes={["nav-forward"]}
                className="grid grid-cols-12 gap-x-6 lg:gap-x-10 py-9 md:py-14 border-b border-border-default group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
              >
                <div className="col-span-3 md:col-span-2">
                  <span
                    className="font-display text-foreground/15 group-hover:text-accent-default/70 transition-colors duration-500 tabular-nums"
                    style={{
                      fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {p.eyebrow}
                  </span>
                </div>
                <div className="col-span-9 md:col-span-6">
                  <h3
                    className="font-display text-balance group-hover:text-accent-default transition-colors duration-500"
                    style={{ fontSize: "var(--text-display-md)" }}
                  >
                    {p.title}
                  </h3>
                </div>
                <div className="col-span-12 md:col-span-4 mt-6 md:mt-2 flex md:justify-between">
                  <p className="text-foreground/70 leading-relaxed text-base max-w-md text-pretty">
                    {p.summary}
                  </p>
                  <ArrowUpRight
                    size={20}
                    className="text-foreground/30 group-hover:text-accent-default group-hover:rotate-45 transition-[transform,color] duration-500 ml-4 shrink-0 hidden md:block"
                  />
                </div>
              </NavLink>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <Reveal delay={0.2}>
          <NavLink
            href="/services"
            transitionTypes={["nav-forward"]}
            className="mt-10 inline-flex items-center gap-2 text-foreground/85 hover:text-accent-default transition-colors group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
          >
            <span className="border-b border-border-default group-hover:border-accent-default pb-0.5 transition-colors">
              Explore the full service map
            </span>
            <ArrowUpRight
              size={16}
              className="transition-[transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </NavLink>
        </Reveal>
      </Container>
    </section>
  );
}
