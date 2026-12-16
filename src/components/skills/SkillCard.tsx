import type { SkillGroup } from "@/types";
import Card from "@/components/ui/Card";
import Tag from "@/components/ui/Tag";

type SkillCardProps = {
  group: SkillGroup;
};

export default function SkillCard({ group }: SkillCardProps) {
  return (
    <Card>
      <h3 className="font-semibold">{group.title}</h3>
      <p className="mt-1 text-sm text-muted">{group.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li key={skill}>
            <Tag>{skill}</Tag>
          </li>
        ))}
      </ul>
    </Card>
  );
}
