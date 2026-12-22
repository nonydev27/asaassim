import Image from "next/image";
import { profile } from "@/data/profile";

const facts = [
  { label: "Role", value: profile.role },
  { label: "Company", value: profile.company },
  { label: "Studied at", value: "KNUST" },
  { label: "Based in", value: profile.location },
];

// Candid photo with quick facts layered on top, shown beside the About text.
export default function ProfileCard() {
  return (
    <figure className="relative h-fit overflow-hidden rounded-3xl border border-line">
      <Image
        src={profile.photos.candid}
        alt={`${profile.name}, smiling, in an Ankara print top`}
        placeholder="blur"
        sizes="(min-width: 1024px) 420px, 100vw"
        className="aspect-[3/4] h-auto w-full object-cover object-[50%_40%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />

      <figcaption className="absolute inset-x-0 bottom-0 p-6">
        <p className="font-display text-3xl">{profile.name}</p>
        <p className="mt-1 text-sm text-muted">{profile.headline.join(" · ")}</p>
        <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-line/80 bg-bg/60 px-3 py-2 backdrop-blur"
            >
              <dt className="font-mono text-[0.65rem] tracking-wider text-accent uppercase">
                {fact.label}
              </dt>
              <dd className="mt-0.5">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  );
}
