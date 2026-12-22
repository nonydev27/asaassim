import { Suspense } from "react";
import { getNews } from "@/lib/news";
import Section from "@/components/ui/Section";
import NewsCarousel from "@/components/news/NewsCarousel";

async function NewsFeed() {
  const items = await getNews();
  if (items.length === 0) {
    return (
      <p className="font-mono text-sm text-muted">
        <span className="text-accent">$</span> feeds unreachable right now. Check back soon.
      </p>
    );
  }
  return <NewsCarousel items={items} />;
}

function NewsSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-56 animate-pulse rounded-lg border border-line bg-surface" />
      ))}
    </div>
  );
}

export default function News() {
  return (
    <Section
      id="news"
      index="07"
      title="Security News"
      subtitle="What's happening in cybersecurity and tech right now, the stuff worth reading."
    >
      <Suspense fallback={<NewsSkeleton />}>
        <NewsFeed />
      </Suspense>
    </Section>
  );
}
