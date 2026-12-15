import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import ProfileCard from "@/components/about/ProfileCard";

export default function About() {
  return (
    <Section id="about" index="01" title="About" subtitle="A little about who I am and what I do.">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-muted leading-relaxed">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        <ProfileCard />
      </div>
    </Section>
  );
}
