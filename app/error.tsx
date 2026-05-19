"use client";

import { useEffect } from "react";
import { Container } from "@/components/container";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error(error);
    }
  }, [error]);

  return (
    <section className="pt-12 md:pt-20 pb-16 md:pb-24">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <div className="eyebrow">Status · Error</div>
            {error.digest && (
              <div className="mt-3 font-mono text-xs text-foreground/45 tabular">
                Digest · {error.digest}
              </div>
            )}
          </div>
          <div className="col-span-12 md:col-span-9">
            <h1
              className="font-display text-balance"
              style={{ fontSize: "var(--text-display-xl)" }}
            >
              Something broke{" "}
              <span style={{ color: "var(--accent)" }}>on our side.</span>
            </h1>
            <p className="mt-10 max-w-2xl text-foreground/80 text-lg leading-relaxed text-pretty">
              The team has been notified. Try again, or write to us if the issue
              persists.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                onClick={() => reset()}
                className="inline-flex items-center gap-2 h-11 pl-5 pr-4 bg-foreground text-background text-sm font-medium hover:bg-accent-default transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
              >
                Try again
              </button>
              <a
                href="mailto:hello@qudralabs.ai"
                className="inline-flex items-center gap-2 h-11 px-1 text-sm text-foreground/85 hover:text-accent-default border-b border-border-default hover:border-accent-default transition-colors"
              >
                hello@qudralabs.ai
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
