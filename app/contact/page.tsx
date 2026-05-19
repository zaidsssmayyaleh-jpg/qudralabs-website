import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your AI ambition. A Qudra partner replies within one business day.",
};

const responseSpec = [
  { label: "First reply", value: "≤ 24h" },
  { label: "First call lead time", value: "≤ 5 days" },
  { label: "Mutual NDA", value: "ready on call" },
  { label: "Read by", value: "a partner, every message" },
];

export default function ContactPage() {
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
        <section className="pt-12 md:pt-20 pb-10 md:pb-14">
          <Container size="wide">
            <Reveal delay={0.1}>
              <h1
                className="font-display max-w-[14ch] text-balance"
                style={{ fontSize: "var(--text-display-xl)" }}
              >
                Start a{" "}
                <span style={{ color: "var(--accent)" }}>conversation.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-12 grid grid-cols-12 gap-x-6 lg:gap-x-10">
                <p className="col-span-12 md:col-span-8 text-lg md:text-xl text-foreground/85 leading-relaxed text-pretty">
                  Tell us about your AI ambition. A partner reads every inbound
                  message and replies within one business day.
                </p>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* Response spec strip, instrument-panel feel. Sets the contract
            visually before the form does textually. */}
        <section
          className="border-y border-border-default"
          style={{ background: "var(--color-surface-1)" }}
        >
          <Container size="wide">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border-default">
              {responseSpec.map((s, i) => (
                <div
                  key={s.label}
                  className={`py-7 px-6 md:px-10 ${
                    i === 0 ? "pl-0" : ""
                  } ${i === responseSpec.length - 1 ? "pr-0" : ""}`}
                >
                  <div className="font-mono text-[0.65rem] uppercase tracking-[0.08em] text-foreground/50">
                    {s.label}
                  </div>
                  <div
                    className="mt-2 font-display tabular"
                    style={{
                      fontSize: "clamp(1.25rem, 2vw, 1.875rem)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section
          className="border-t border-border-default"
          style={{ paddingBlock: "var(--space-section)" }}
        >
          <Container size="wide">
            <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 gap-y-16">
              <div className="col-span-12 md:col-span-7">
                <ContactForm />
              </div>

              <aside className="col-span-12 md:col-span-4 md:col-start-9 space-y-12">
                <div>
                  <div className="eyebrow mb-4">Direct</div>
                  <a
                    href={`mailto:${company.email}`}
                    className="font-display hover:text-accent-default transition-colors break-all"
                    style={{ fontSize: "var(--text-headline-md)" }}
                  >
                    {company.email}
                  </a>
                </div>

                <div>
                  <div className="eyebrow mb-4">Offices</div>
                  <ul className="space-y-3">
                    {company.locations.map((l, i) => (
                      <li
                        key={l}
                        className="flex items-baseline gap-3 font-display text-foreground/90"
                        style={{ fontSize: "1.5rem" }}
                      >
                        <span className="font-mono text-xs text-accent-default tabular w-6 shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border-default pt-8">
                  <div className="eyebrow-accent mb-4">For executives</div>
                  <p className="text-foreground/80 leading-relaxed text-base text-pretty">
                    For a confidential introduction or board-level engagement,
                    write directly to our founder at{" "}
                    <a
                      href={`mailto:${company.partnersEmail}`}
                      className="text-foreground border-b border-foreground/30 hover:border-accent-default hover:text-accent-default transition-colors"
                    >
                      {company.partnersEmail}
                    </a>
                    .
                  </p>
                </div>
              </aside>
            </div>
          </Container>
        </section>
      </article>
    </ViewTransition>
  );
}
