"use client";

import { useEffect, useState } from "react";

const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/";

type ScrambleTextProps = {
  text: string;
};

// "Decrypts" the text once on load: random glyphs settle into the real letters
// from left to right. Screen readers and reduced-motion users get the plain text.
export default function ScrambleText({ text }: ScrambleTextProps) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const total = text.length * 3;
    const timer = setInterval(() => {
      frame += 1;
      const settled = Math.floor(frame / 3);
      setShown(
        text
          .split("")
          .map((char, i) =>
            i < settled || char === " " ? char : glyphs[Math.floor(Math.random() * glyphs.length)],
          )
          .join(""),
      );
      if (frame >= total) clearInterval(timer);
    }, 35);

    return () => clearInterval(timer);
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </>
  );
}
