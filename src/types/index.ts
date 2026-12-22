import type { StaticImageData } from "next/image";

export type SocialLink = {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "mail" | "x" | "globe";
};

export type Profile = {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  headline: string[];
  location: string;
  company: string;
  education: string;
  intro: string;
  about: string[];
  email?: string;
  photos: {
    portrait: StaticImageData;
    speaking: StaticImageData;
    candid: StaticImageData;
  };
  socials: SocialLink[];
};

export type NavItem = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
};

export type ExperienceItem = {
  title: string;
  organisation: string;
  period: string;
  location?: string;
  points: string[];
};

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  badge?: string;
  link?: string;
};

export type Highlight = {
  kind: "Award" | "Community" | "Speaking" | "Fellowship";
  title: string;
  organisation: string;
  date?: string;
  description: string;
};

export type NewsItem = {
  title: string;
  link: string;
  date: string;
  summary: string;
  source: string;
  category: "Cybersecurity" | "Tech";
};

export type Mentorship = {
  intro: string;
  pillars: { title: string; description: string }[];
  note: { quote: string; from: string };
};
