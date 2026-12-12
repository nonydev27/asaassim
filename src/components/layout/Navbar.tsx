"use client";

import { useState } from "react";
import { navItems, profile } from "@/data/profile";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <a href="#top" className="font-mono text-sm font-semibold">
          <span className="text-accent">~/</span>
          {profile.firstName.toLowerCase()}
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-7 text-sm text-muted">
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
          className="rounded-md p-2 text-muted hover:text-ink md:hidden"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </Container>

      {open && <MobileMenu onNavigate={() => setOpen(false)} />}
    </header>
  );
}
