import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Contact() {
  const primaryLink = profile.socials[0];

  return (
    <Section id="contact" index="08" title="Contact">
      <div className="relative overflow-hidden rounded-lg border border-line bg-surface p-8 text-center sm:p-16">
        <p className="relative font-mono text-sm text-accent">$ ./say-hello.sh</p>
        <h3 className="relative mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Need a security assessment, a code review, a speaker or a mentor?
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
              <Icon name={primaryLink.icon} className="h-4 w-4" /> Follow on {primaryLink.label}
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
