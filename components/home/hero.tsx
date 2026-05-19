"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/container";
import { NavLink } from "@/components/nav-link";

/**
 * Hero, editorial capability brief.
 *
 * Pre-fold composition: brand mark line, headline (3 lines, light weight),
 * abstract column offset right, primary + secondary CTA. Spec strip at the
 * foot replaces the symmetric "trusted by" row.
 *
 * Padding trimmed so the spec strip stays above the fold on a 768-900px
 * viewport, where editorial signals matter most on first paint.
 */

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden">
      {/* Atmospheric backdrop, pure CSS. */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          backgroundImage:
            "radial-gradient(1100px 660px at 78% 14%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 -z-10 opacity-[0.16] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          color: "var(--border)",
          maskImage:
            "radial-gradient(ellipse at 50% 30%, black 35%, transparent 75%)",
        }}
      />

      <Container size="wide">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 pt-8 md:pt-12 pb-12 md:pb-16">
          {/* Header strip: brand mark line only. */}
          <motion.div
            className="col-span-12 flex flex-wrap items-center gap-4 mb-8 md:mb-12"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow flex items-center gap-3">
              <span className="size-1.5 rounded-full bg-accent-default" />
              Qudra <span lang="ar" dir="rtl" className="not-italic">·&nbsp;قدرة&nbsp;·</span> capability
            </span>
          </motion.div>

          {/* Headline column. Lines composed for varied emphasis: first
              two read as a statement, third reverses to accent for voltage. */}
          <h1 className="col-span-12 font-display text-foreground text-balance">
            {[
              { text: "Enterprise AI", italic: false, accent: false },
              { text: "capability,", italic: false, accent: false },
              { text: "built and deployed.", italic: false, accent: true },
            ].map((line, i) => (
              <motion.span
                key={i}
                className="block"
                style={{
                  fontSize: "var(--text-display-xl)",
                  color: line.accent ? "var(--accent)" : undefined,
                }}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.0,
                  delay: 0.08 + i * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {line.text}
              </motion.span>
            ))}
          </h1>

          {/* Abstract column, left-aligned with the headline. */}
          <motion.div
            className="col-span-12 md:col-span-8 mt-10 md:mt-14"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="eyebrow mb-4">Abstract</div>
            <p className="text-lg md:text-[1.35rem] leading-[1.45] max-w-2xl text-pretty text-foreground/90">
              Qudra Labs is a founder-led AI consultancy. We design, build, and
              ship production AI systems for enterprise and government —
              embedded with your team, across the United States and the Arab
              world.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <NavLink
                href="/contact"
                transitionTypes={["nav-forward"]}
                className="group inline-flex items-center gap-2 h-11 pl-5 pr-4 bg-foreground text-background text-sm font-medium hover:bg-accent-default transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
              >
                Start a conversation
                <ArrowUpRight
                  size={16}
                  className="transition-[transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </NavLink>
              <NavLink
                href="/services"
                transitionTypes={["nav-forward"]}
                className="inline-flex items-center gap-2 h-11 px-1 text-sm text-foreground/90 hover:text-accent-default border-b border-border-default hover:border-accent-default transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
              >
                See how we work
                <ArrowUpRight size={14} />
              </NavLink>
            </div>
          </motion.div>
        </div>

        {/* Spec strip: tabular, mono, dense. */}
        <motion.div
          className="grid grid-cols-12 gap-x-6 lg:gap-x-10 border-t border-border-default py-7 mb-2"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.95 }}
        >
          <SpecCol label="Practice" value="Strategy · Build · Run" />
          <SpecCol label="Approach" value="Founder-led" />
          <SpecCol label="Sectors" value="Enterprise · Government" />
          <SpecCol label="Languages" value="English · Arabic" align="right" />
        </motion.div>
      </Container>
    </section>
  );
}

function SpecCol({
  label,
  value,
  align = "left",
}: {
  label: string;
  value: string;
  align?: "left" | "right";
}) {
  return (
    <div
      className={`col-span-6 md:col-span-3 ${align === "right" ? "md:text-right" : ""}`}
    >
      <div className="eyebrow">{label}</div>
      <div
        className="mt-1.5 font-mono text-sm tabular"
        style={{ color: "var(--color-ink-strong)" }}
      >
        {value}
      </div>
    </div>
  );
}
