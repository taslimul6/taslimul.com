import type { ComponentType } from "react";
import { Footer, Navbar, StatusBar } from "@/components/layout";
import {
  Contact,
  Experience,
  GitHub,
  Hero,
  Intro,
  Metrics,
  Projects,
  Services,
  StackMarquee,
  Testimonials,
  YouTube,
} from "@/components/sections";
import { testimonials } from "@/data/site";

/** Refresh the live GitHub data at most every 6 hours (Incremental Static Regeneration). */
export const revalidate = 21600;

/**
 * Numbered sections, top to bottom. They are labelled [01], [02]… automatically in this
 * order, so reordering or removing a line here keeps the numbering correct.
 * A section with nothing to show (e.g. Testimonials with no reviews yet) is left out.
 */
const numberedSections: { key: string; Component: ComponentType<{ index?: string }>; show?: boolean }[] = [
  { key: "projects", Component: Projects },
  { key: "github", Component: GitHub },
  { key: "services", Component: Services },
  { key: "experience", Component: Experience },
  { key: "testimonials", Component: Testimonials, show: testimonials.length > 0 },
  { key: "youtube", Component: YouTube },
  { key: "contact", Component: Contact },
];

/** Home page. It only composes sections, top to bottom. */
export default function HomePage() {
  const visible = numberedSections.filter((s) => s.show !== false);

  return (
    <>
      <StatusBar />
      <Navbar />
      <main id="top">
        <Hero />
        <Intro />
        <StackMarquee />
        <Metrics />
        {visible.map(({ key, Component }, i) => (
          <Component key={key} index={String(i + 1).padStart(2, "0")} />
        ))}
      </main>
      <Footer />
    </>
  );
}
