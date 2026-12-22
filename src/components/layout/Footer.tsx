import { profile } from "@/data/profile";
import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Footer() {
  return (
    <footer className="relative border-t border-line/60 py-10">
      <div className="pattern-ankara absolute inset-x-0 top-0 h-1 opacity-70" aria-hidden="true" />
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p className="font-mono">
          <span className="text-leaf">$</span> echo &quot;© {profile.name}. Stay curious, stay safe.&quot;
        </p>
        <SocialLinks />
      </Container>
    </footer>
  );
}
