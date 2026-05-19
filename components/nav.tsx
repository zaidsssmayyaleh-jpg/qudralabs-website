"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Container } from "@/components/container";
import { NavLink } from "@/components/nav-link";
import { cn } from "@/lib/cn";

/**
 * Sticky nav, persistent across routes via the layout's
 * <ViewTransition name="persistent-nav"> wrapper. Links pass
 * transitionTypes so the page transition slides in the correct
 * direction. Going to a route deeper in the IA than current uses
 * 'nav-forward'; going back to an ancestor uses 'nav-back'.
 *
 * Active state matches both exact and prefix paths so /case-studies/[slug]
 * still highlights "Work" in the nav. Mobile menu has an animated drawer
 * with a footer spec strip mirroring the hero's editorial register.
 */

const links = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const orderIndex: Record<string, number> = {
  "/": 0,
  "/services": 1,
  "/about": 2,
  "/contact": 3,
};

function directionFor(from: string, to: string): "nav-forward" | "nav-back" {
  const norm = (p: string) => "/" + p.split("/").filter(Boolean)[0] || "/";
  const fromKey = norm(from) === "/" ? "/" : norm(from);
  const toKey = norm(to) === "/" ? "/" : norm(to);
  const a = orderIndex[fromKey] ?? 99;
  const b = orderIndex[toKey] ?? 99;
  return b >= a ? "nav-forward" : "nav-back";
}

export function Nav() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer on route change. React 19 idiom for
  // "reset state when a prop changes": pair the value with the state
  // and reconcile during render.
  const [openForPath, setOpenForPath] = useState(pathname);
  if (openForPath !== pathname) {
    setOpenForPath(pathname);
    if (open) setOpen(false);
  }

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500",
        scrolled
          ? "backdrop-blur-md bg-background/80 border-b border-border-default/60"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <Container size="wide">
        <div className="h-14 md:h-16 flex items-center justify-between gap-6">
          <Logo />

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => {
              const active =
                pathname === l.href ||
                (l.href !== "/" && pathname.startsWith(l.href));
              const direction = directionFor(pathname, l.href);
              return (
                <NavLink
                  key={l.href}
                  href={l.href}
                  transitionTypes={[direction]}
                  className={cn(
                    "relative px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default",
                    active
                      ? "text-foreground"
                      : "text-foreground/60 hover:text-foreground"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {l.label}
                  {active && (
                    <span
                      aria-hidden
                      className="absolute left-3 right-3 -bottom-px h-px bg-accent-default"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <NavLink
              href="/contact"
              transitionTypes={[directionFor(pathname, "/contact")]}
              className="hidden md:inline-flex items-center gap-1.5 h-9 pl-3.5 pr-3 bg-foreground text-background text-sm font-medium hover:bg-accent-default transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
            >
              Start a conversation
              <ArrowUpRight size={14} aria-hidden />
            </NavLink>
            <button
              className="md:hidden size-9 inline-flex items-center justify-center text-foreground/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            className="md:hidden border-t border-border-default bg-background overflow-hidden"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <Container size="wide">
              <nav className="flex flex-col py-8 divide-y divide-border-default/60">
                {links.map((l, i) => {
                  const active =
                    pathname === l.href ||
                    (l.href !== "/" && pathname.startsWith(l.href));
                  return (
                    <NavLink
                      key={l.href}
                      href={l.href}
                      transitionTypes={[directionFor(pathname, l.href)]}
                      className={cn(
                        "flex items-baseline justify-between py-4 font-display tracking-tight",
                        active ? "text-accent-default" : "text-foreground"
                      )}
                      style={{ fontSize: "var(--text-headline-md)" }}
                    >
                      <span>{l.label}</span>
                      <span className="font-mono text-xs text-foreground/40 tabular">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </NavLink>
                  );
                })}
              </nav>
              <div className="pb-8 pt-2 flex flex-wrap items-center justify-between gap-4">
                <NavLink
                  href="/contact"
                  transitionTypes={[directionFor(pathname, "/contact")]}
                  className="inline-flex items-center justify-center h-11 px-5 bg-foreground text-background text-sm font-medium"
                >
                  Start a conversation
                </NavLink>
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-foreground/45">
                  Dallas, TX
                </span>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
