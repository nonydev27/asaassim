import Image from "next/image";
import { profile } from "@/data/profile";

const idFields = [
  { key: "name", value: profile.name },
  { key: "role", value: `${profile.role} @ ${profile.company}` },
  { key: "base", value: profile.location },
];

// Elizabeth's portrait framed like an ID card: viewfinder corners, a slow scan
// line and her details underneath in monospace.
export default function HeroPortrait() {
  return (
    <figure className="mx-auto w-full max-w-sm">
      <div className="brackets">
        <div className="relative overflow-hidden rounded-md border border-line bg-surface">
          <Image
            src={profile.photos.portrait}
            alt={`Portrait of ${profile.name}`}
            placeholder="blur"
            preload
            fetchPriority="high"
            sizes="(min-width: 640px) 384px, 90vw"
            className="aspect-[4/5] h-auto w-full object-cover object-[50%_35%]"
          />
          <div className="scanline pointer-events-none absolute inset-x-0 top-0" aria-hidden="true" />
          <span className="absolute top-3 left-3 rounded bg-bg/80 px-2 py-1 font-mono text-[0.65rem] tracking-wider text-accent uppercase backdrop-blur">
            ● verified
          </span>
        </div>
      </div>

      <figcaption className="mt-6 rounded-md border border-line bg-surface p-4 font-mono text-xs">
        {idFields.map((field) => (
          <p key={field.key} className="flex gap-3 py-0.5">
            <span className="w-10 shrink-0 text-accent">{field.key}</span>
            <span className="text-muted">{field.value}</span>
          </p>
        ))}
        <p className="flex items-center gap-3 py-0.5">
          <span className="w-10 shrink-0 text-accent">status</span>
          <span className="flex items-center gap-2 text-muted">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            active · open to talks & mentoring
          </span>
        </p>
      </figcaption>
    </figure>
  );
}
