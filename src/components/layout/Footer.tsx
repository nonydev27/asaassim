import { profile } from "@/data/profile";
import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-line/60 py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p className="font-mono">
          <span className="text-accent">$</span> echo &quot;Built with care by {profile.name}&quot;
        </p>
        <SocialLinks />
      </Container>
    </footer>
  );
}
