"use client";

import { useEffect, useState } from "react";

type TypedRolesProps = {
  words: string[];
};

// Types each word out, pauses, deletes it, then moves to the next.
// With reduced motion it simply shows the first word.
export default function TypedRoles({ words }: TypedRolesProps) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(words[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const word = words[index];
    let delay = deleting ? 45 : 90;
    if (!deleting && length === word.length) delay = 1800;
    if (deleting && length === 0) delay = 300;

    const timer = setTimeout(() => {
      if (!deleting && length === word.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else {
        setLength(length + (deleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [words, index, length, deleting]);

  return (
    <span className="font-mono text-accent">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {words[index].slice(0, length)}
        <span className="cursor text-accent">▋</span>
      </span>
    </span>
  );
}
