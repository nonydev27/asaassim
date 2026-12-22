"use client";

import { useEffect, useState } from "react";
import { navItems, profile } from "@/data/profile";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-line/60 bg-bg/75 backdrop-blur-lg" : "border-b border-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-accent/40 bg-accent-soft font-mono text-xs font-semibold text-accent">
            {profile.initials}
          </span>
          <span className="font-mono text-sm font-semibold">
            <span className="text-accent">~/</span>
            {profile.firstName.toLowerCase()}
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-6 text-sm text-muted">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-md p-2 text-muted hover:text-ink lg:hidden"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </Container>

      {open && <MobileMenu onNavigate={() => setOpen(false)} />}
    </header>
  );
}
