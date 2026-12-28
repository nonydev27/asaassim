import { mentorship } from "@/data/mentorship";
import Section from "@/components/ui/Section";

export default function Mentorship() {
  return (
    <Section
      id="mentorship"
      index="06"
      title="Mentorship"
      subtitle="Paying it forward, because nobody gets into cyber alone."
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <p className="text-xl leading-relaxed text-ink">{mentorship.intro}</p>
        <ul className="space-y-4">
          {mentorship.pillars.map((pillar, i) => (
            <li key={pillar.title} className="flex gap-4">
              <span className="font-mono text-sm text-accent">0{i + 1}</span>
              <div>
                <p className="font-semibold">{pillar.title}</p>
                <p className="mt-1 text-sm text-muted">{pillar.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
