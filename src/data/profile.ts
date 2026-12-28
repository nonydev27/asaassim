import type { NavItem, Profile, Stat } from "@/types";
import portrait from "../../public/images/elizabeth/portrait-campus.jpg";
import speaking from "../../public/images/elizabeth/speaking.jpg";
import candid from "../../public/images/elizabeth/smiling.jpg";

// Everything personal lives here. Update this file to change the site content.
export const profile: Profile = {
  name: "Elizabeth Asaassim",
  firstName: "Elizabeth",
  initials: "EA",
  role: "Penetration Tester",
  headline: ["Offensive Security", "WiCyS West Africa", "CyberGirls 3.0"],
  location: "Accra, Ghana",
  company: "CYBERTEQ",
  education: "Kwame Nkrumah University of Science and Technology (KNUST)",
  intro:
    "I break things on purpose so they don't break by accident. I'm a penetration tester focused on offensive security, with a side of code review and a background in social media management.",
  about: [
    "I'm a penetration tester based in Accra, Ghana, working in offensive security at CYBERTEQ. My job is to think like an attacker: find the weak spots in systems and applications before someone with worse intentions does.",
    "Alongside testing, I do code review, reading through source code to catch security issues early, when they are cheapest to fix.",
    "Before security, I built a solid background in social media management. It taught me how people share information online, and it gives me a practical eye for how much an attacker can learn from what we post.",
    "I studied at KNUST, I'm part of Women in CyberSecurity (WiCyS) West Africa and an alumna of the CyberGirls 3.0 fellowship. I care about getting more women into cybersecurity and helping everyday people stay safe online.",
  ],
  email: "asaasimelizabeth30@gmail.com",
  // Photos live in public/images/elizabeth/. Static imports give Next.js
  // their size and a blur placeholder for free.
  photos: { portrait, speaking, candid },
  socials: [
    { label: "X", href: "https://x.com/Asaassim", icon: "x" },
    { label: "TikTok", href: "https://www.tiktok.com/@asaassim", icon: "tiktok" },
    { label: "Snapchat", href: "https://www.snapchat.com/@asaassim", icon: "snapchat" },
    // TODO: add LinkedIn once her exact profile URL is confirmed
    // { label: "LinkedIn", href: "https://www.linkedin.com/in/<her-handle>", icon: "linkedin" },
  ],
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Highlights", href: "#highlights" },
  { label: "Mentorship", href: "#mentorship" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
];

export const stats: Stat[] = [
  { value: "Best Solution", label: "Digilog IPOC 2024" },
  { value: "2,100+", label: "LinkedIn followers" },
  { value: "3", label: "Countries collaborated with" },
];
