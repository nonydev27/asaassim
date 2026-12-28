import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line/60 py-10">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p className="font-mono">
          <span className="text-accent">$</span> echo &quot;© {profile.name}&quot;
        </p>
        <SocialLinks />
      </Container>
    </footer>
  );
}
