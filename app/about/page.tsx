import type { Metadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import { Container } from "@/components/container";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/reveal";
import { CtaBand } from "@/components/home/cta-band";
import { team, beliefsLong, company } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Qudra Labs is a founder-led AI consultancy based in Dallas, Texas, serving enterprise and government clients across the United States and the Arab world.",
};

function LinkedinIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.91 1.65-1.85 3.4-1.85 3.63 0 4.3 2.39 4.3 5.5v6.24zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
    </svg>
  );
}

const locationDetail: Record<
  string,
  { tz: string; founded: string; focus: string }
> = {
  "Dallas, Texas": {
    tz: "UTC−06:00",
    founded: "Est. 2026",
    focus: "US · MENA · Government · Enterprise",
  },
};

export default function AboutPage() {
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
        {/* Header */}
        <section className="pt-12 md:pt-20 pb-12 md:pb-16">
          <Container size="wide">
            <Reveal delay={0.1}>
              <h1
                className="font-display max-w-[20ch] text-balance"
                style={{ fontSize: "var(--text-display-xl)" }}
              >
                A senior practitioner{" "}
                <span style={{ color: "var(--accent)" }}>
                  who builds for a living.
                </span>
              </h1>
            </Reveal>
          </Container>
        </section>

        {/* Story, two-column long-form */}
        <section
          className="border-t border-border-default"
          style={{ paddingBlock: "var(--space-section)" }}
        >
          <Container size="wide">
            <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10">
              <aside className="col-span-12 md:col-span-3">
                <Reveal>
                  <div className="eyebrow">Origin</div>
                </Reveal>
              </aside>
              <div className="col-span-12 md:col-span-8 mt-6 md:mt-0 space-y-7 text-lg md:text-xl text-foreground/85 leading-[1.55] text-pretty">
                <Reveal delay={0.1}>
                  <p>
                    Qudra was founded by a senior operator who spent more than
                    a decade leading AI inside Fortune 500 companies. The
                    pattern was always the same: brilliant strategy work that
                    never shipped, ambitious pilots that died on the way to
                    production, and clients left holding the bag.
                  </p>
                </Reveal>
                <Reveal delay={0.2}>
                  <p>
                    Qudra exists to do the opposite. Every engagement is led
                    personally by the founder, paired with a senior bench. Every
                    program is measured against what reaches production and
                    what changes the numbers, not how thick the deliverable
                    was.
                  </p>
                </Reveal>
                <Reveal delay={0.3}>
                  <p>
                    The name{" "}
                    <em
                      lang="ar"
                      dir="rtl"
                      className="not-italic text-accent-default"
                    >
                      قدرة
                    </em>{" "}
                    means &ldquo;capability&rdquo; in Arabic. It captures what
                    we owe every client: not advice, not artifacts, but durable
                    capability that lives on after we leave.
                  </p>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>

        {/* Beliefs, long form. Differentiated from the home page's short
            beliefs by a paragraph of context plus a quantified figure that
            anchors each belief in something measurable. */}
        <section
          className="border-t border-border-default"
          style={{
            paddingBlock: "var(--space-section)",
            background: "var(--color-surface-1)",
          }}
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
                    className="font-display max-w-[18ch] text-balance"
                    style={{ fontSize: "var(--text-display-lg)" }}
                  >
                    Four ideas that shape{" "}
                    <em className="not-italic" style={{ color: "var(--accent)" }}>
                      every engagement.
                    </em>
                  </h2>
                </Reveal>
              </div>
            </div>

            <StaggerChildren className="border-t border-border-default">
              {beliefsLong.map((b, i) => (
                <StaggerItem key={b.title}>
                  <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 py-9 md:py-12 border-b border-border-default">
                    <div className="col-span-2 md:col-span-1">
                      <span className="font-mono text-xs text-accent-default tracking-[0.1em] tabular">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="col-span-10 md:col-span-7">
                      <h3
                        className="font-display tracking-tight text-balance"
                        style={{ fontSize: "var(--text-headline-lg)" }}
                      >
                        {b.title}
                      </h3>
                      <p className="mt-5 text-foreground/80 leading-relaxed text-base md:text-lg max-w-2xl text-pretty">
                        {b.body}
                      </p>
                    </div>
                    <div className="col-span-12 md:col-span-4 mt-6 md:mt-2 md:text-right">
                      <div
                        className="font-display text-accent-default tabular"
                        style={{ fontSize: "var(--text-headline-md)" }}
                      >
                        {b.figure.value}
                      </div>
                      <div className="mt-2 text-xs text-foreground/55 leading-relaxed max-w-[28ch] md:ml-auto">
                        {b.figure.label}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </Container>
        </section>

        {/* Co-founders. Asymmetric layout, alternating with focus chips,
            location-time signals, and a LinkedIn link per row. */}
        <section
          className="border-t border-border-default"
          style={{ paddingBlock: "var(--space-section)" }}
        >
          <Container size="wide">
            <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 mb-10 md:mb-14">
              <div className="col-span-12 md:col-span-3">
                <Reveal>
                  <div className="eyebrow">Founder</div>
                </Reveal>
              </div>
              <div className="col-span-12 md:col-span-9">
                <Reveal delay={0.1}>
                  <h2
                    className="font-display max-w-[16ch] text-balance"
                    style={{ fontSize: "var(--text-display-lg)" }}
                  >
                    Built by the person{" "}
                    <span style={{ color: "var(--accent)" }}>who does the work.</span>
                  </h2>
                </Reveal>
                <Reveal delay={0.2}>
                  <p className="mt-8 max-w-2xl text-foreground/75 leading-relaxed text-lg text-pretty">
                    Qudra is founder-led. The person who pitches the work is
                    the person who delivers it. Engagements scale with a bench
                    of senior engineers and operators we trust by name.
                  </p>
                </Reveal>
              </div>
            </div>

            <StaggerChildren className="border-t border-border-default">
              {team.map((t, i) => {
                const initials = t.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")
                  .slice(0, 2);
                const onRight = i % 2 === 1;
                return (
                  <StaggerItem key={t.name}>
                    <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 py-9 md:py-11 border-b border-border-default group">
                      {/* Avatar column. Renders the LinkedIn-sourced photo
                          when present, falls back to a hairline-framed
                          monogram so the layout stays intact even if the
                          image hasn't been dropped in yet. */}
                      <div
                        className={`col-span-2 md:col-span-2 ${
                          onRight ? "md:order-3 md:text-right" : ""
                        }`}
                      >
                        <div
                          className={`inline-flex relative ${
                            onRight ? "md:ml-auto" : ""
                          }`}
                        >
                          {t.image ? (
                            <div className="size-16 md:size-20 relative overflow-hidden border border-border-default">
                              <Image
                                src={t.image}
                                alt={`${t.name}, ${t.role}`}
                                fill
                                sizes="80px"
                                className="object-cover grayscale-[0.15] contrast-[1.02]"
                              />
                              <span
                                aria-hidden
                                className="absolute -bottom-px left-0 h-px w-1/3 bg-accent-default"
                              />
                            </div>
                          ) : (
                            <div
                              className="size-16 md:size-20 border border-border-default flex items-center justify-center font-display text-foreground/55 select-none relative"
                              style={{ fontSize: "1.5rem", letterSpacing: "-0.02em" }}
                            >
                              {initials}
                              <span
                                aria-hidden
                                className="absolute -bottom-px left-0 h-px w-1/3 bg-accent-default"
                              />
                            </div>
                          )}
                        </div>
                        <div className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-foreground/45 tabular">
                          P · {String(i + 1).padStart(2, "0")}
                        </div>
                      </div>

                      {/* Name + role + focus chip + LinkedIn */}
                      <div
                        className={`col-span-10 md:col-span-4 ${
                          onRight ? "md:order-2" : ""
                        }`}
                      >
                        <h3
                          className="font-display text-balance"
                          style={{ fontSize: "var(--text-headline-md)" }}
                        >
                          {t.name}
                        </h3>
                        <div className="mt-1 text-sm text-accent-default font-mono uppercase tracking-[0.06em]">
                          {t.role}
                        </div>
                        <div className="mt-3 inline-flex items-center gap-2 text-[0.65rem] font-mono uppercase tracking-[0.08em] text-foreground/55 border-t border-border-default pt-3">
                          <span>{t.location}</span>
                          <span className="size-1 rounded-full bg-foreground/30" aria-hidden />
                          <span>{t.focus}</span>
                        </div>
                        {t.linkedin && (
                          <a
                            href={t.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${t.name} on LinkedIn`}
                            className="mt-4 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] text-foreground/65 hover:text-accent-default transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
                          >
                            <LinkedinIcon />
                            <span>LinkedIn</span>
                          </a>
                        )}
                      </div>

                      {/* Bio */}
                      <p
                        className={`col-span-12 md:col-span-6 mt-4 md:mt-2 text-foreground/80 leading-relaxed text-pretty ${
                          onRight ? "md:order-1" : ""
                        }`}
                      >
                        {t.bio}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerChildren>
          </Container>
        </section>

        {/* Locations enriched. Each row carries timezone, founding year, and
            local focus, so the wall of "Active office" labels gets replaced
            with concrete data. */}
        <section
          className="border-t border-border-default"
          style={{ paddingBlock: "var(--space-section)" }}
        >
          <Container size="wide">
            <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 items-end">
              <div className="col-span-12 md:col-span-4">
                <Reveal>
                  <div className="eyebrow">Where we work</div>
                </Reveal>
                <Reveal delay={0.1}>
                  <h2
                    className="mt-8 font-display text-balance"
                    style={{ fontSize: "var(--text-display-md)" }}
                  >
                    One studio,{" "}
                    <span style={{ color: "var(--accent)" }}>global reach.</span>
                  </h2>
                </Reveal>
              </div>
              <div className="col-span-12 md:col-span-8 mt-12 md:mt-0">
                <ul className="border-y border-border-default divide-y divide-border-default">
                  {company.locations.map((loc, i) => {
                    const meta = locationDetail[loc] ?? {
                      tz: "—",
                      founded: "—",
                      focus: "—",
                    };
                    return (
                      <li
                        key={loc}
                        className="py-6 md:py-9 grid grid-cols-12 gap-x-6 lg:gap-x-10 items-baseline"
                      >
                        <span className="col-span-1 font-mono text-xs text-accent-default tabular">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="col-span-11 md:col-span-5 font-display"
                          style={{ fontSize: "var(--text-headline-lg)" }}
                        >
                          {loc}
                        </span>
                        <span className="col-span-6 md:col-span-2 mt-2 md:mt-0 font-mono text-xs text-foreground/65 tabular">
                          {meta.tz}
                        </span>
                        <span className="col-span-6 md:col-span-1 mt-2 md:mt-0 font-mono text-xs text-foreground/65 tabular">
                          {meta.founded}
                        </span>
                        <span className="col-span-12 md:col-span-3 mt-2 md:mt-0 md:text-right font-mono text-xs text-foreground/65 leading-relaxed">
                          {meta.focus}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <CtaBand />
      </article>
    </ViewTransition>
  );
}
