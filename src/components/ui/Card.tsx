type CardProps = {
  children: React.ReactNode;
  className?: string;
};

// Surface used across the page. The "spotlight" class adds a soft glow that
// follows the cursor (see Spotlight.tsx).
export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`spotlight rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/5 ${className}`}
    >
      {children}
    </div>
  );
}
