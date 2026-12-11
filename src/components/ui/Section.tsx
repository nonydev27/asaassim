import Container from "./Container";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type SectionProps = {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

// Wraps every page section with the same spacing, heading and reveal animation.
export default function Section({ id, index, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-line/60 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading index={index} title={title} subtitle={subtitle} />
        </Reveal>
        <Reveal>{children}</Reveal>
      </Container>
    </section>
  );
}
