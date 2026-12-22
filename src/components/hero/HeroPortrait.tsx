import Image from "next/image";
import { profile } from "@/data/profile";
import Icon from "@/components/ui/Icon";

// Elizabeth's portrait in an arch frame with a slowly turning gradient ring
// and a few floating badges.
export default function HeroPortrait() {
  return (
    <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
      {/* Gradient ring */}
      <div className="absolute -inset-1.5 overflow-hidden rounded-t-full rounded-b-[2.5rem]">
        <div className="ring-gradient spin-slow absolute -inset-1/2 opacity-80" />
      </div>

      <div className="relative overflow-hidden rounded-t-full rounded-b-[2.25rem] border-4 border-bg bg-surface">
        <Image
          src={profile.photos.portrait}
          alt={`Portrait of ${profile.name}`}
          placeholder="blur"
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 448px, (min-width: 640px) 384px, 90vw"
          className="aspect-[4/5] h-auto w-full object-cover object-[50%_35%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/80 to-transparent" />
      </div>

      {/* Floating terminal chip */}
      <div className="float absolute -bottom-6 -left-4 rounded-xl border border-line bg-surface/90 px-4 py-3 font-mono text-xs shadow-xl shadow-black/40 backdrop-blur sm:-left-10">
        <p>
          <span className="text-leaf">$</span> whoami
        </p>
        <p className="mt-1 text-muted">
          {profile.firstName.toLowerCase()} <span className="text-accent">— pentester</span>
        </p>
      </div>

      {/* Floating community badge */}
      <div className="float float-delay absolute top-10 -right-3 flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3.5 py-2 text-xs shadow-xl shadow-black/40 backdrop-blur sm:-right-8">
        <Icon name="shield" className="h-4 w-4 text-amber" />
        <span>{profile.headline[1]}</span>
      </div>

      <div className="float absolute right-6 -bottom-3 flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3.5 py-2 text-xs shadow-xl shadow-black/40 backdrop-blur">
        <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
        Open to talks & collabs
      </div>
    </div>
  );
}
