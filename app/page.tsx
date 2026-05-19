import { ViewTransition } from "react";
import { Hero } from "@/components/home/hero";
import { ValueProp } from "@/components/home/value-prop";
import { ServicesPreview } from "@/components/home/services-preview";
import { CapabilityArtifact } from "@/components/home/artifact";
import { CtaBand } from "@/components/home/cta-band";

/**
 * Home page, honest baseline.
 *
 * Removed from the template:
 *   - ClientMarquee       : no real client logos to show
 *   - CaseStudiesPreview  : case files empty until a real engagement ships
 *   - Testimonials        : every quote in the template was fabricated
 */
export default function HomePage() {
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
      <div>
        <Hero />
        <ValueProp />
        <ServicesPreview />
        <CapabilityArtifact />
        <CtaBand />
      </div>
    </ViewTransition>
  );
}
