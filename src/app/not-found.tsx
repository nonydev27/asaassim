import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center py-32">
      <Container className="text-center">
        <p className="font-mono text-sm text-accent">$ curl -I {"<this page>"}</p>
        <h1 className="mt-4 text-6xl font-bold tracking-tight">404</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Access denied… just kidding. This page doesn&apos;t exist, or it was moved.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/">Back to home</Button>
        </div>
      </Container>
    </main>
  );
}
