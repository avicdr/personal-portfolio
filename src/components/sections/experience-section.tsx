import { SectionHeading } from "@/components/sections/section-heading";
import { Timeline } from "@/components/timeline";

export function ExperienceSection() {
  return (
    <section className="container-wide py-28 md:py-40">
      <SectionHeading
        eyebrow="003 — The path so far"
        title="A short history of shipping."
        description="From freelance contracts to AI insurtech to distributed systems research — three years of building in production."
      />
      <Timeline />
    </section>
  );
}
