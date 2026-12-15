import Image from "next/image";
import { profile } from "@/data/profile";
import Card from "@/components/ui/Card";

const facts = [
  { label: "Role", value: profile.role },
  { label: "Company", value: profile.company },
  { label: "Education", value: profile.education },
  { label: "Based in", value: profile.location },
];

// Photo (or initials) plus quick facts, shown beside the About text.
export default function ProfileCard() {
  return (
    <Card className="h-fit">
      <div className="flex items-center gap-4">
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={profile.name}
            width={72}
            height={72}
            className="h-18 w-18 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-18 w-18 items-center justify-center rounded-full border border-accent/40 bg-accent-soft font-mono text-xl text-accent">
            {profile.initials}
          </div>
        )}
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="text-sm text-muted">{profile.headline.join(" · ")}</p>
        </div>
      </div>

      <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
        {facts.map((fact) => (
          <div key={fact.label} className="flex justify-between gap-4">
            <dt className="text-muted">{fact.label}</dt>
            <dd className="text-right">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
