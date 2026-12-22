type CardProps = {
  children: React.ReactNode;
  className?: string;
};

// Surface used across the page. The "spotlight" class adds a faint glow that
// follows the cursor (see Spotlight.tsx).
export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`spotlight rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent/40 ${className}`}
    >
      {children}
    </div>
  );
}
