import Link from "next/link";
import { Container } from "@/components/container";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="pt-12 md:pt-20 pb-16 md:pb-24">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <div className="eyebrow">Status · 404</div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h1
              className="font-display text-balance"
              style={{ fontSize: "var(--text-display-xl)" }}
            >
              The page you came for{" "}
              <span style={{ color: "var(--accent)" }}>is not on file.</span>
            </h1>
            <p className="mt-10 max-w-2xl text-foreground/80 text-lg leading-relaxed text-pretty">
              It may have moved, or never existed. Either way, the practice is
              still open. Try one of the entry points below.
            </p>

            <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-10 max-w-2xl">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
              ].map((l, i) => (
                <li key={l.href} className="flex items-baseline gap-4 border-t border-border-default pt-3">
                  <span className="font-mono text-xs text-accent-default tabular w-6 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Link
                    href={l.href}
                    className="font-display text-2xl hover:text-accent-default transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
