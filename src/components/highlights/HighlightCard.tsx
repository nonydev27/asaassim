import type { Highlight } from "@/types";
import Card from "@/components/ui/Card";

type HighlightCardProps = {
  highlight: Highlight;
};

export default function HighlightCard({ highlight }: HighlightCardProps) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs uppercase tracking-wider text-accent">
          {highlight.kind}
        </span>
        {highlight.date && <span className="font-mono text-xs text-muted">{highlight.date}</span>}
      </div>
      <h3 className="mt-3 font-semibold">{highlight.title}</h3>
      <p className="mt-1 text-sm text-muted">{highlight.organisation}</p>
      <p className="mt-4 text-sm leading-relaxed text-muted">{highlight.description}</p>
    </Card>
  );
}
