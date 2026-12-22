import type { Project } from "@/types";
import Card from "@/components/ui/Card";
import Tag from "@/components/ui/Tag";
import Icon from "@/components/ui/Icon";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-3xl">{project.title}</h3>
          <p className="mt-1 font-mono text-xs text-muted">{project.subtitle}</p>
        </div>
        {project.badge && (
          <span className="shrink-0 rounded-full border border-warn/40 bg-warn/10 px-3 py-1 text-xs font-medium text-warn">
            🏆 {project.badge}
          </span>
        )}
      </div>

      <p className="mt-4 text-muted">{project.description}</p>

      <ul className="mt-4 space-y-1.5 text-sm text-muted">
        {project.highlights.map((point) => (
          <li key={point} className="flex gap-3">
            <span className="text-accent" aria-hidden="true">
              ▹
            </span>
            {point}
          </li>
        ))}
      </ul>

      <ul className="mt-6 flex flex-wrap gap-2 pt-2">
        {project.tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm text-accent hover:underline"
        >
          Read more <Icon name="arrow" className="h-4 w-4" />
        </a>
      )}
    </Card>
  );
}
