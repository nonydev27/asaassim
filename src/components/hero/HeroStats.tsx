import { stats } from "@/data/profile";

export default function HeroStats() {
  return (
    <dl className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-surface px-6 py-5">
          <dt className="font-mono text-xs text-muted">{stat.label}</dt>
          <dd className="mt-1 text-2xl font-semibold text-ink">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
