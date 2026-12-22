import Image from "next/image";
import { profile } from "@/data/profile";

const facts = [
  { label: "Role", value: profile.role },
  { label: "Company", value: profile.company },
  { label: "Education", value: profile.education },
  { label: "Based in", value: profile.location },
];

// Candid photo plus quick facts, shown beside the About text.
export default function ProfileCard() {
  return (
    <figure className="h-fit">
      <div className="brackets">
        <Image
          src={profile.photos.candid}
          alt={`${profile.name}, smiling`}
          placeholder="blur"
          sizes="(min-width: 1024px) 420px, 100vw"
          className="aspect-[4/5] h-auto w-full rounded-md border border-line object-cover object-[50%_40%]"
        />
      </div>
      <figcaption className="mt-6 rounded-lg border border-line bg-surface p-5">
        <p className="font-semibold">{profile.name}</p>
        <p className="text-sm text-muted">{profile.headline.join(" · ")}</p>
        <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
          {facts.map((fact) => (
            <div key={fact.label} className="flex justify-between gap-4">
              <dt className="text-muted">{fact.label}</dt>
              <dd className="text-right">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  );
}
