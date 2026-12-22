import { skillGroups } from "@/data/skills";

const items = skillGroups.flatMap((group) => group.skills);

// A slow, endless strip of skills between the hero and the rest of the page.
export default function SkillMarquee() {
  return (
    <div className="border-y border-line/60 bg-surface/40 py-5" aria-hidden="true">
      <div className="marquee-mask overflow-hidden">
        <div className="marquee flex w-max gap-10">
          {[...items, ...items].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-10 font-display text-2xl whitespace-nowrap text-muted italic"
            >
              {item}
              <span className="text-base not-italic text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
