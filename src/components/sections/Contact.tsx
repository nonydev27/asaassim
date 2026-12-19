import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Contact() {
  const primaryLink = profile.socials[0];

  return (
    <Section id="contact" index="06" title="Contact">
      <div className="rounded-2xl border border-line bg-surface p-8 text-center sm:p-14">
        <p className="font-mono text-sm text-accent">$ ./say-hello.sh</p>
        <h3 className="mx-auto mt-4 max-w-xl text-2xl font-semibold sm:text-3xl">
          Need a security assessment, a code review or a speaker?
        </h3>
        <p className="mx-auto mt-4 max-w-lg text-muted">
          I&apos;m always happy to talk about offensive security, women in cyber and keeping
          people safe online. My inbox is open.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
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

        <div className="mt-8 flex justify-center">
          <SocialLinks />
        </div>
      </div>
    </Section>
  );
}
