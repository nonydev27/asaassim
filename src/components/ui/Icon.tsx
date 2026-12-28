import type { SocialLink } from "@/types";

type IconName = SocialLink["icon"] | "arrow" | "menu" | "close" | "shield" | "pin";

type IconProps = {
  name: IconName;
  className?: string;
};

// Simple inline icons so the site needs no icon library.
const paths: Record<IconName, React.ReactNode> = {
  linkedin: (
    <>
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    </>
  ),
  github: (
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </>
  ),
  x: <path d="M4 4l16 16M20 4 4 20" />,
  tiktok: <path d="M9 12a4 4 0 1 0 4 4V3a6 6 0 0 0 6 6" />,
  snapchat: (
    <path d="M12 3c-3 0-5 2.2-5 5v2.5l-2-.5c-.8 1.2.6 2 1.8 2.5C6.2 14.8 4.8 16 3 16.5c.3 1.2 1.6 1.4 3 1.5l.5 1.5c1.5-.4 2.7-.2 3.5.5.7.6 1.3 1 2 1s1.3-.4 2-1c.8-.7 2-.9 3.5-.5L18 18c1.4-.1 2.7-.3 3-1.5-1.8-.5-3.2-1.7-3.8-4 1.2-.5 2.6-1.3 1.8-2.5l-2 .5V8c0-2.8-2-5-5-5z" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
};

export default function Icon({ name, className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
