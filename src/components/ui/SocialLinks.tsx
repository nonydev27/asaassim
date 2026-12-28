import { profile } from "@/data/profile";
import Icon from "./Icon";

// Shows the social icons from the profile data. Renders nothing if none are set.
export default function SocialLinks() {
  if (profile.socials.length === 0) return null;

  return (
    <ul className="flex gap-3">
      {profile.socials.map((social) => (
        <li key={social.href}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Icon name={social.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
