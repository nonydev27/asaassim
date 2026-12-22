type SectionHeadingProps = {
  index: string;
  title: string;
  subtitle?: string;
};

export default function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-14 max-w-2xl">
      <p className="flex items-center gap-3 font-mono text-sm text-accent">
        {index}
        <span className="h-px w-10 bg-accent/50" aria-hidden="true" />
        <span className="text-muted">{title.toLowerCase()}</span>
      </p>
      <h2 className="mt-3 font-display text-5xl tracking-tight sm:text-6xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-muted">{subtitle}</p>}
    </div>
  );
}
