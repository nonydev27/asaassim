import { skillGroups } from "@/data/skills";
import Section from "@/components/ui/Section";
import SkillCard from "@/components/skills/SkillCard";

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      title="Skills"
      subtitle="What I bring to a security team, from testing to telling the story."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <SkillCard key={group.title} group={group} />
        ))}
      </div>
    </Section>
  );
}
