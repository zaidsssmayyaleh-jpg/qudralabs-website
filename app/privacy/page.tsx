import type { Metadata } from "next";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Qudra Labs collects, uses, and protects information about visitors and clients.",
};

export default function PrivacyPage() {
  return (
    <article>
      <section className="pt-12 md:pt-20 pb-10 md:pb-14">
        <Container size="wide">
          <h1
            className="font-display max-w-[20ch]"
            style={{ fontSize: "var(--text-display-lg)" }}
          >
            Privacy notice.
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
                This page is a placeholder. Qudra Labs collects only the
                information you submit through the contact form, plus standard
                server logs (IP address, user agent, request timing) for
                operational and security purposes.
              </p>
              <p>
                We do not sell information to third parties. We do not run
                third-party advertising or marketing trackers. Inbound messages
                are read by a partner and stored on encrypted infrastructure for
                the duration of any related engagement.
              </p>
              <p>
                A full data processing addendum and DPIA template is available
                on request for prospective and active clients. Write to{" "}
                <a
                  href="mailto:privacy@qudralabs.ai"
                  className="text-accent-default border-b border-accent-default/40 hover:border-accent-default transition-colors"
                >
                  privacy@qudralabs.ai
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
