import { projects } from "@/data/projects";
import Section from "@/components/ui/Section";
import ProjectCard from "@/components/projects/ProjectCard";

export default function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      title="Projects"
      subtitle="Things I've built and shared, from hackathon wins to security awareness."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
