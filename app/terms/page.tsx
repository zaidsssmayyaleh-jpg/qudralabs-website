import type { Metadata } from "next";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms governing use of qudralabs.ai and engagement with Qudra Labs.",
};

export default function TermsPage() {
  return (
    <article>
      <section className="pt-12 md:pt-20 pb-10 md:pb-14">
        <Container size="wide">
          <h1
            className="font-display max-w-[20ch]"
            style={{ fontSize: "var(--text-display-lg)" }}
          >
            Terms of use.
          </h1>
        </Container>
      </section>
      <section className="border-t border-border-default py-12 md:py-16">
        <Container size="wide">
          <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10">
            <aside className="col-span-12 md:col-span-3">
              <div className="eyebrow">Effective</div>
              <p className="mt-3 font-mono text-sm text-foreground/70 tabular">
                {new Date().toISOString().slice(0, 10)}
              </p>
            </aside>
            <div className="col-span-12 md:col-span-8 space-y-8 text-foreground/85 leading-relaxed text-lg max-w-3xl text-pretty">
              <p>
                This page is a placeholder. By using qudralabs.ai you agree that
                content here is provided for informational purposes only and
                does not constitute legal, financial, or engineering advice.
              </p>
              <p>
                Engagements are governed by a separately-signed master services
                agreement. Case file metrics are composite, anonymized, and
                self-reported. Verified references are available under NDA for
                qualified buyers.
              </p>
              <p>
                For questions on these terms, write to{" "}
                <a
                  href="mailto:legal@qudralabs.ai"
                  className="text-accent-default border-b border-accent-default/40 hover:border-accent-default transition-colors"
                >
                  legal@qudralabs.ai
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </article>
  );
}
