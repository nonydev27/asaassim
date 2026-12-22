import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import ProfileCard from "@/components/about/ProfileCard";
import TerminalCard from "@/components/hero/TerminalCard";

export default function About() {
  const [lead, ...rest] = profile.about;

  return (
    <Section id="about" index="01" title="About" subtitle="A little about who I am and what I do.">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-display text-3xl leading-snug text-ink">{lead}</p>
          <div className="mt-6 space-y-5 leading-relaxed text-muted">
            {rest.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10">
            <TerminalCard />
          </div>
        </div>
        <ProfileCard />
      </div>
    </Section>
  );
}
