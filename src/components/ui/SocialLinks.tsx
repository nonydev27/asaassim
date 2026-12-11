import { profile } from "@/data/profile";
import Icon from "./Icon";

// Shows the social icons from the profile data. Renders nothing if none are set.
export default function SocialLinks() {
  if (profile.socials.length === 0) return null;

  return (
    <ul className="flex gap-4">
      {profile.socials.map((social) => (
        <li key={social.href}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="text-muted transition-colors hover:text-accent"
          >
            <Icon name={social.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
