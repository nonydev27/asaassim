import { stats } from "@/data/profile";

export default function HeroStats() {
  return (
    <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt className="text-sm text-muted">{stat.label}</dt>
          <dd className="mt-1 text-2xl font-semibold text-ink">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
