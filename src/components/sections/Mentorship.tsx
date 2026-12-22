import { mentorship } from "@/data/mentorship";
import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";

export default function Mentorship() {
  return (
    <Section
      id="mentorship"
      index="06"
      title="Mentorship"
      subtitle="Paying it forward, because nobody gets into cyber alone."
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-xl leading-relaxed text-ink">{mentorship.intro}</p>
          <ul className="mt-8 space-y-4">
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

        <Card className="relative h-fit border-accent/30 p-8">
          <p className="font-mono text-xs text-accent">
            $ cat ./notes/thank-you-{profile.firstName.toLowerCase()}.txt
          </p>
          <blockquote className="mt-6 text-xl leading-relaxed text-ink">
            <span className="text-accent">“</span>
            {mentorship.note.quote}
            <span className="text-accent">”</span>
          </blockquote>
          <p className="mt-6 font-mono text-sm text-muted">— {mentorship.note.from}</p>
        </Card>
      </div>
    </Section>
  );
}
