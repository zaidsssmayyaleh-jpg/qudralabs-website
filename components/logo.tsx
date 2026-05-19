import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Qudra wordmark. The Q is a custom SVG letter with eyes inside the
 * counter; "udra" is rendered as Bricolage Grotesque text immediately
 * after the Q so the whole thing reads as a single wordmark.
 *
 * The SVG viewBox is sized to the bowl only (cap-height region), with
 * the tail drawn beyond y=56 and `overflow: visible` so the descender
 * spills below the baseline like a typeset Q would.
 */

export function Logo({
  className,
  size = "md",
  markOnly = false,
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  markOnly?: boolean;
}) {
  // Wordmark font size; the Q SVG sizes off this so the cap-heights match.
  const fontPx = size === "sm" ? 24 : size === "lg" ? 38 : 28;
  // Approximate cap-height ratio for Bricolage Grotesque at weight 600.
  const capPx = fontPx * 0.72;
  const qWidth = capPx * (64 / 56);

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-baseline group select-none",
        className
      )}
      aria-label="Qudra Labs, home"
      style={{ gap: 0, lineHeight: 1 }}
    >
      <Mark width={qWidth} height={capPx} />
      {!markOnly && (
        <span
          className="font-display text-foreground"
          style={{
            fontSize: `${fontPx}px`,
            fontWeight: 600,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            // Tighten optical kerning between the SVG Q and the letter "u".
            marginLeft: `${fontPx * -0.06}px`,
          }}
        >
          udra
        </span>
      )}
    </Link>
  );
}

export function Mark({
  width,
  height,
  className,
}: {
  width?: number | string;
  height?: number | string;
  className?: string;
}) {
  return (
    <svg
      width={width ?? 28}
      height={height ?? 25}
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      style={{ overflow: "visible", display: "inline-block" }}
      className={cn("transition-transform duration-700", className)}
    >
      {/* Q bowl: solid disk with the counter punched out via even-odd
          fill rule, so the ring renders as one path. Bowl spans the full
          cap-height (y=0 to y=56). */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
        d="M 32 0
           A 28 28 0 1 0 32 56
           A 28 28 0 1 0 32 0 Z
           M 32 12
           A 16 16 0 1 1 32 44
           A 16 16 0 1 1 32 12 Z"
      />

      {/* Tail: a heavy diagonal bar starting inside the lower-right of
          the counter and exiting through the bottom-right of the bowl
          into the descender. */}
      <path
        fill="currentColor"
        d="M 36 38 L 58 60 L 53 66 L 32 45 Z"
      />

      {/* Eyes inside the counter, terracotta. */}
      <circle cx="25" cy="25" r="3.6" fill="var(--accent)" />
      <circle cx="39" cy="25" r="3.6" fill="var(--accent)" />

      {/* Catchlights, low-opacity, to give the mark life. */}
      <circle cx="23.9" cy="23.9" r="1.1" fill="white" fillOpacity="0.85" />
      <circle cx="37.9" cy="23.9" r="1.1" fill="white" fillOpacity="0.85" />
    </svg>
  );
}
