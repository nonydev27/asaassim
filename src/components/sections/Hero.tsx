import { profile } from "@/data/profile";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import HeroPortrait from "@/components/hero/HeroPortrait";
import HeroStats from "@/components/hero/HeroStats";
import TypedRoles from "@/components/hero/TypedRoles";
import ScrambleText from "@/components/hero/ScrambleText";

const roles = ["penetration tester", "secure code reviewer", "mentor", "women-in-cyber advocate"];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-xs text-accent">
              <Icon name="shield" className="h-3.5 w-3.5" />
              Offensive Security
            </p>

            <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-7xl">
              <ScrambleText text={profile.name} />
            </h1>

            <p className="mt-5 min-h-[3.5rem] font-mono text-lg text-muted sm:min-h-0 sm:text-xl">
              <span className="text-accent">$</span> role --current: <TypedRoles words={roles} />
            </p>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>

            <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted">
              <Icon name="pin" className="h-4 w-4 text-accent" />
              {profile.location}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#projects">
                View my work <Icon name="arrow" className="h-4 w-4" />
              </Button>
              <Button href="#contact" variant="outline">
                Get in touch
              </Button>
            </div>
          </div>

          <HeroPortrait />
        </div>

        <HeroStats />
      </Container>
    </section>
  );
}
