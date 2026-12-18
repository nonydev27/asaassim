import { highlights } from "@/data/highlights";
import Section from "@/components/ui/Section";
import HighlightCard from "@/components/highlights/HighlightCard";

export default function Highlights() {
  return (
    <Section
      id="highlights"
      index="05"
      title="Highlights"
      subtitle="Awards, talks and the communities I'm part of."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {highlights.map((highlight) => (
          <HighlightCard key={highlight.title} highlight={highlight} />
        ))}
      </div>
    </Section>
  );
}
