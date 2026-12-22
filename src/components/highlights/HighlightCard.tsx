import type { Highlight } from "@/types";
import Card from "@/components/ui/Card";

type HighlightCardProps = {
  highlight: Highlight;
};

const kindStyles: Record<Highlight["kind"], string> = {
  Award: "text-amber border-amber/30 bg-amber/10",
  Speaking: "text-accent border-accent/30 bg-accent/10",
  Community: "text-leaf border-leaf/30 bg-leaf/10",
  Fellowship: "text-ink border-line bg-surface-2",
};

export default function HighlightCard({ highlight }: HighlightCardProps) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-4">
        <span
          className={`rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem] tracking-wider uppercase ${kindStyles[highlight.kind]}`}
        >
          {highlight.kind}
        </span>
        {highlight.date && <span className="font-mono text-xs text-muted">{highlight.date}</span>}
      </div>
      <h3 className="mt-4 text-lg font-semibold">{highlight.title}</h3>
      <p className="mt-1 text-sm text-muted">{highlight.organisation}</p>
      <p className="mt-4 text-sm leading-relaxed text-muted">{highlight.description}</p>
    </Card>
  );
}
