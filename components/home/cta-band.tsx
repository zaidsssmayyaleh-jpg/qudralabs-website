import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { NavLink } from "@/components/nav-link";

/**
 * Closing CTA. Drenched in the deep terracotta that the design memory
 * locks in as the brand's "drenched" moment. ink color overridden
 * locally so the band reads as a committed brand surface in both
 * dark and light modes.
 */

export function CtaBand() {
  return (
    <section
      className="relative border-t border-border-default"
      style={{
        paddingBlock: "var(--space-section-loose)",
        background: "var(--color-accent-deep)",
        color: "oklch(96% 0.02 70)",
      }}
    >
      {/* Subtle texture overlay so the drenched flat doesn't read plastic. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.08,
          mixBlendMode: "overlay",
          backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/></svg>\")",
        }}
      />
      <Container size="wide">
        <div className="relative grid grid-cols-12 gap-x-6 lg:gap-x-10 items-end">
          <div className="col-span-12 md:col-span-9">
            <Reveal>
              <h2
                className="font-display text-balance"
                style={{
                  fontSize: "var(--text-display-lg)",
                  color: "oklch(98% 0.02 75)",
                }}
              >
                Ready to build something
                <br />
                that actually ships?
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p
                className="mt-6 max-w-xl text-lg leading-relaxed text-pretty"
                style={{ color: "oklch(94% 0.02 70)" }}
              >
                Tell us about your AI ambition. A partner reads every inbound
                message and replies within one business day, usually with a
                sharper version of the question you came in with.
              </p>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-3 mt-10 md:mt-0 md:text-right">
            <Reveal delay={0.25}>
              <NavLink
                href="/contact"
                transitionTypes={["nav-forward"]}
                className="group inline-flex items-center gap-2 h-12 pl-6 pr-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  background: "oklch(96% 0.02 70)",
                  color: "var(--color-accent-deep)",
                }}
              >
                Start a conversation
                <ArrowUpRight
                  size={16}
                  className="transition-[transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </NavLink>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
