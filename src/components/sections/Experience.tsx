import { experience } from "@/data/experience";
import Section from "@/components/ui/Section";
import TimelineItem from "@/components/experience/TimelineItem";

export default function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      title="Experience"
      subtitle="Where I've worked and what I've learned along the way."
    >
      <ol className="ml-1.5 space-y-12 border-l border-accent/30">
        {experience.map((item) => (
          <TimelineItem key={`${item.organisation}-${item.title}`} item={item} />
        ))}
      </ol>
    </Section>
  );
}
