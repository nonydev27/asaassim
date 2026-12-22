import type { Highlight } from "@/types";
import Card from "@/components/ui/Card";

type HighlightCardProps = {
  highlight: Highlight;
};

const kindStyles: Record<Highlight["kind"], string> = {
  Award: "text-warn border-warn/30 bg-warn/10",
  Speaking: "text-accent border-accent/30 bg-accent-soft",
  Community: "text-accent border-accent/30 bg-accent-soft",
  Fellowship: "text-ink border-line bg-surface-2",
};

export default function HighlightCard({ highlight }: HighlightCardProps) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-4">
        <span
          className={`rounded border px-2 py-0.5 font-mono text-[0.7rem] tracking-wider uppercase ${kindStyles[highlight.kind]}`}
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
