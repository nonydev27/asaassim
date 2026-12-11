type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/40 ${className}`}
    >
      {children}
    </div>
  );
}
