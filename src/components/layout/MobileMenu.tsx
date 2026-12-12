import { navItems } from "@/data/profile";

type MobileMenuProps = {
  onNavigate: () => void;
};

export default function MobileMenu({ onNavigate }: MobileMenuProps) {
  return (
    <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-bg md:hidden">
      <ul className="flex flex-col px-4 py-3">
        {navItems.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              onClick={onNavigate}
              className="block py-3 text-muted transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
