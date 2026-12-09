import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    title: "Offensive Security",
    description: "Finding weaknesses before attackers do.",
    skills: [
      "Penetration Testing",
      "Vulnerability Assessment",
      "Security Reporting",
      "Social Engineering Awareness",
    ],
  },
  {
    title: "Secure Code",
    description: "Reviewing code with a security mindset.",
    skills: ["Code Review", "Django", "Database Management", "Web Applications"],
  },
  {
    title: "Tools & Design",
    description: "Everyday tools for building and planning.",
    skills: ["Figma", "Google Sheets"],
  },
  {
    title: "Communication",
    description: "Making security understandable.",
    skills: [
      "Social Media Management",
      "Security Awareness",
      "Public Speaking",
      "Teamwork",
    ],
  },
];
