import { Container } from "@/components/container";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/reveal";
import { beliefs } from "@/lib/content";

/**
 * What we believe, on the home page. Numbered editorial rows with a thin
 * rule between each. Title and headline sit far left; supporting paragraph
 * sits far right. Reads like a capability spec sheet, not a feature wall.
 *
 * Headline: instead of fading the second clause (a tic that recurs across
 * pages), the second clause runs in display italic and accent-deep,
 * giving the line a different rhythm.
 */

export function ValueProp() {
  return (
    <section
      className="relative border-t border-border-default"
      style={{ paddingBlock: "var(--space-section)" }}
    >
      <Container size="wide">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 mb-10 md:mb-14">
          <div className="col-span-12 md:col-span-3">
            <Reveal>
              <div className="eyebrow">What we believe</div>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-9">
            <Reveal delay={0.1}>
              <h2
                className="font-display text-balance"
                style={{ fontSize: "var(--text-display-lg)" }}
              >
                Most AI consulting never ships.{" "}
                <em className="not-italic" style={{ color: "var(--accent)" }}>
                  Ours always does.
                </em>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-7 max-w-2xl text-lg text-foreground/80 leading-relaxed text-pretty">
                We were started by operators and engineers who got tired of
                watching beautiful slide decks gather dust. Qudra exists to
                build AI systems that run, and to leave clients capable of
                running them.
              </p>
            </Reveal>
          </div>
        </div>

        <StaggerChildren className="border-t border-border-default">
          {beliefs.map((b, i) => (
            <StaggerItem key={b.title}>
              <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 py-7 md:py-10 border-b border-border-default group hover:bg-foreground/[0.025] transition-colors duration-300">
                <div className="col-span-2 md:col-span-1">
                  <span className="font-mono text-xs text-accent-default tracking-widest tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3
                  className="col-span-10 md:col-span-7 font-display text-balance"
                  style={{ fontSize: "var(--text-headline-lg)" }}
                >
                  {b.title}
                </h3>
                <p className="col-span-12 md:col-span-4 mt-4 md:mt-2 text-foreground/70 leading-relaxed text-base text-pretty">
                  {b.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </section>
  );
}
