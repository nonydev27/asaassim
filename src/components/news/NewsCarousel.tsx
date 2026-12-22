"use client";

import { useEffect, useRef, useState } from "react";
import type { NewsItem } from "@/types";
import Icon from "@/components/ui/Icon";

type NewsCarouselProps = {
  items: NewsItem[];
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// Horizontally scrolling headline cards. Advances by itself every few seconds,
// pausing while hovered or focused, and never when reduced motion is on.
export default function NewsCarousel({ items }: NewsCarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  const step = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const width = card ? card.getBoundingClientRect().width + 20 : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (direction === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: direction * width, behavior: "smooth" });
  };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => step(1), 6000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 font-mono text-xs text-muted">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          live feed · refreshed hourly
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous headlines"
            className="rounded-md border border-line p-2 text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <Icon name="arrow" className="h-4 w-4 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next headlines"
            className="rounded-md border border-line p-2 text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        aria-label="Latest tech and cybersecurity headlines"
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]"
      >
        {items.map((item) => (
          <li
            key={item.link}
            className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
          >
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="spotlight group flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent/50"
            >
              <div className="flex items-center justify-between gap-3 font-mono text-[0.7rem]">
                <span
                  className={`rounded border px-2 py-0.5 uppercase tracking-wider ${
                    item.category === "Cybersecurity"
                      ? "border-accent/30 bg-accent-soft text-accent"
                      : "border-warn/30 bg-warn/10 text-warn"
                  }`}
                >
                  {item.category}
                </span>
                <time dateTime={item.date} className="text-muted">
                  {dateFormat.format(new Date(item.date))}
                </time>
              </div>
              <h3 className="mt-4 leading-snug font-semibold group-hover:text-accent">{item.title}</h3>
              {item.summary && (
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{item.summary}</p>
              )}
              <p className="mt-auto flex items-center gap-2 pt-5 font-mono text-xs text-muted">
                {item.source}
                <Icon name="arrow" className="h-3.5 w-3.5 -rotate-45 transition-transform group-hover:translate-x-0.5" />
              </p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
