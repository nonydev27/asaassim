import type { ExperienceItem } from "@/types";

type TimelineItemProps = {
  item: ExperienceItem;
};

export default function TimelineItem({ item }: TimelineItemProps) {
  return (
    <li className="relative pl-8">
      <span
        className="absolute top-1.5 left-0 h-3.5 w-3.5 -translate-x-[7.5px] rounded-full bg-gradient-to-br from-accent to-amber ring-4 ring-bg"
        aria-hidden="true"
      />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-xl font-semibold">
          {item.title} <span className="text-accent">@ {item.organisation}</span>
        </h3>
        <p className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-muted">{item.period}</p>
      </div>
      {item.location && <p className="mt-1 text-sm text-muted">{item.location}</p>}
      <ul className="mt-4 space-y-2 text-muted">
        {item.points.map((point) => (
          <li key={point} className="flex gap-3">
            <span className="text-accent" aria-hidden="true">
              ▹
            </span>
            {point}
          </li>
        ))}
      </ul>
    </li>
  );
}
