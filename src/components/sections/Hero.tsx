import { profile } from "@/data/profile";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import TerminalCard from "@/components/hero/TerminalCard";
import HeroStats from "@/components/hero/HeroStats";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-xs text-accent">
              <Icon name="shield" className="h-3.5 w-3.5" />
              Offensive Security
            </p>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
              Hi, I&apos;m {profile.firstName}.
              <span className="block text-muted">{profile.role}.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-muted">{profile.intro}</p>

            <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted">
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

          <TerminalCard />
        </div>

        <HeroStats />
      </Container>
    </section>
  );
}
