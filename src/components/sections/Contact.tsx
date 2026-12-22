import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Contact() {
  const primaryLink = profile.socials[0];

  return (
    <Section id="contact" index="06" title="Contact">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 text-center sm:p-16">
        <div
          className="glow pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 bg-accent"
          aria-hidden="true"
        />
        <div className="pattern-ankara absolute inset-x-0 top-0 h-2 opacity-80" aria-hidden="true" />
        <p className="relative font-mono text-sm text-leaf">$ ./say-hello.sh</p>
        <h3 className="relative mx-auto mt-4 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
          Need a security assessment, a code review or a{" "}
          <span className="text-gradient italic">speaker</span>?
        </h3>
        <p className="relative mx-auto mt-5 max-w-lg text-muted">
          I&apos;m always happy to talk about offensive security, women in cyber and keeping
          people safe online. My inbox is open.
        </p>

        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          {profile.email && (
            <Button href={`mailto:${profile.email}`}>
              <Icon name="mail" className="h-4 w-4" /> Send an email
            </Button>
          )}
          {primaryLink && (
            <Button href={primaryLink.href} variant="outline" external>
              <Icon name={primaryLink.icon} className="h-4 w-4" /> {primaryLink.label}
            </Button>
          )}
        </div>

        <div className="relative mt-8 flex justify-center">
          <SocialLinks />
        </div>
      </div>
    </Section>
  );
}
