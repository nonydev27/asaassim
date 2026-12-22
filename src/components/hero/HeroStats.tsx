import { stats } from "@/data/profile";

export default function HeroStats() {
  return (
    <dl className="mt-24 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-surface/80 px-6 py-6 backdrop-blur">
          <dt className="font-mono text-xs tracking-wider text-muted uppercase">{stat.label}</dt>
          <dd className="text-gradient mt-2 font-display text-4xl">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
