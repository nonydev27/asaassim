import Image from "next/image";
import { highlights } from "@/data/highlights";
import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import HighlightCard from "@/components/highlights/HighlightCard";

export default function Highlights() {
  return (
    <Section
      id="highlights"
      index="05"
      title="Highlights"
      subtitle="Awards, talks and the communities I'm part of."
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.6fr]">
        <figure className="relative overflow-hidden rounded-3xl border border-line lg:row-span-2">
          <Image
            src={profile.photos.speaking}
            alt={`${profile.name} holding a microphone at a community event`}
            placeholder="blur"
            sizes="(min-width: 1024px) 400px, 100vw"
            className="h-full max-h-[34rem] w-full object-cover object-[50%_25%] lg:max-h-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-6">
            <p className="font-mono text-xs tracking-wider text-amber uppercase">On the mic</p>
            <p className="mt-2 font-display text-2xl leading-snug">
              Making security make sense, for everyone in the room.
            </p>
          </figcaption>
        </figure>

        <div className="grid gap-5 sm:grid-cols-2">
          {highlights.map((highlight) => (
            <HighlightCard key={highlight.title} highlight={highlight} />
          ))}
        </div>
      </div>
    </Section>
  );
}
