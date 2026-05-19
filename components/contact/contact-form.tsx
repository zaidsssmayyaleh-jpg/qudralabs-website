"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const interests = [
  "Strategy advisory",
  "Custom AI build",
  "Transformation program",
  "Fractional CAIO",
  "Other",
];

type FieldErrors = Partial<Record<"name" | "email" | "company" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormData): FieldErrors {
  const errors: FieldErrors = {};
  const name = String(form.get("name") || "").trim();
  const email = String(form.get("email") || "").trim();
  const company = String(form.get("company") || "").trim();
  const message = String(form.get("message") || "").trim();

  if (!name) errors.name = "Tell us your name.";
  if (!email) errors.email = "We need an email to reply.";
  else if (!EMAIL_RE.test(email)) errors.email = "That email looks off, double-check it.";
  if (!company) errors.company = "Which company are you with?";
  if (message.length < 20) errors.message = "Give us a little more, even a sentence helps.";
  return errors;
}

export function ContactForm() {
  const reduced = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [interest, setInterest] = useState<string>(interests[0]);
  const [errors, setErrors] = useState<FieldErrors>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstErrorKey = Object.keys(next)[0] as keyof FieldErrors;
      const el = e.currentTarget.elements.namedItem(firstErrorKey) as HTMLElement | null;
      el?.focus();
      return;
    }
    setSubmitting(true);
    /* In production this would POST to a serverless endpoint
       (Vercel function calling Resend, or a Formspree URL). */
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="border border-border-default bg-foreground/[0.02] p-12 md:p-16 text-center"
            role="status"
          >
            <div className="inline-flex items-center justify-center size-14 border border-accent-default/40 bg-accent-default/10 text-accent-default">
              <Check size={24} aria-hidden />
            </div>
            <h3 className="mt-8 font-display text-3xl md:text-4xl tracking-tight text-balance">
              Thank you. A partner will reach out.
            </h3>
            <p className="mt-5 text-foreground/70 max-w-md mx-auto leading-relaxed text-pretty">
              You&rsquo;ll hear from us within one business day, usually with a
              sharper version of the question you came in with.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-10"
            noValidate
          >
            <Field
              label="Your name"
              htmlFor="name"
              required
              error={errors.name}
            >
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                className="input"
                placeholder="Aisha Patel"
              />
            </Field>

            <Field
              label="Work email"
              htmlFor="email"
              required
              error={errors.email}
            >
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                spellCheck={false}
                inputMode="email"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="input"
                placeholder="aisha@company.com"
              />
            </Field>

            <Field
              label="Company"
              htmlFor="company"
              required
              error={errors.company}
            >
              <input
                id="company"
                name="company"
                required
                autoComplete="organization"
                aria-invalid={!!errors.company}
                aria-describedby={errors.company ? "company-error" : undefined}
                className="input"
                placeholder="Company, Inc."
              />
            </Field>

            <Field label="What are you exploring?" htmlFor="interest" required>
              <div className="flex flex-wrap gap-2 mt-1" role="radiogroup" aria-label="Engagement type">
                {interests.map((i) => {
                  const active = interest === i;
                  return (
                    <button
                      type="button"
                      key={i}
                      role="radio"
                      aria-checked={active}
                      onClick={() => setInterest(i)}
                      className={`px-4 h-10 text-sm transition-[background-color,border-color,color] duration-200 border ${
                        active
                          ? "border-accent-default text-foreground bg-accent-default/10"
                          : "border-border-default text-foreground/65 hover:text-foreground hover:border-foreground/30"
                      } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default`}
                    >
                      {i}
                    </button>
                  );
                })}
                <input type="hidden" name="interest" value={interest} />
              </div>
            </Field>

            <Field
              label="Tell us about your AI ambition"
              htmlFor="message"
              required
              error={errors.message}
            >
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="input resize-none"
                placeholder="What problem are you trying to solve, and what would success look like in 12 months?"
              />
            </Field>

            <div className="pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex items-center gap-2 h-12 px-6 bg-foreground text-background text-sm font-medium hover:bg-accent-default transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
              >
                {submitting ? "Sending…" : "Send to a partner"}
                <ArrowRight
                  size={16}
                  className="transition-[transform] duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </button>
              <p className="mt-6 text-xs text-foreground/45 max-w-md leading-relaxed">
                We reply within one business day. Your information is held in
                confidence and never shared.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  required,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block text-xs font-mono uppercase tracking-[0.18em] text-foreground/55 mb-3"
      >
        {label}
        {required && (
          <span className="text-accent-default ml-1" aria-hidden>
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${htmlFor}-error`}
          className="mt-2 text-xs text-accent-default font-mono tracking-[0.04em]"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
