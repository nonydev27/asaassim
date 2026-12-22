import { profile } from "@/data/profile";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import HeroPortrait from "@/components/hero/HeroPortrait";
import HeroStats from "@/components/hero/HeroStats";
import TypedRoles from "@/components/hero/TypedRoles";

const roles = ["penetration tester", "code reviewer", "security storyteller", "women-in-cyber advocate"];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="glow pointer-events-none absolute -top-24 -left-24 h-96 w-96 bg-accent"
        aria-hidden="true"
      />
      <div
        className="glow pointer-events-none absolute top-40 right-0 h-80 w-80 bg-amber"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-xs text-accent">
              <Icon name="shield" className="h-3.5 w-3.5" />
              {profile.role} @ {profile.company}
            </p>

            <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-tight sm:text-8xl">
              {profile.firstName}
              <span className="text-gradient block italic">
                {profile.name.split(" ").slice(1).join(" ")}
              </span>
            </h1>

            <p className="mt-6 text-xl text-ink sm:text-2xl">
              I&apos;m a <TypedRoles words={roles} />
            </p>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>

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
