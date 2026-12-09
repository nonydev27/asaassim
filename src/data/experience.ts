import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    // TODO: confirm her exact job title and start date at CYBERTEQ
    title: "Offensive Security",
    organisation: "CYBERTEQ",
    period: "Present",
    location: "Accra, Ghana",
    points: [
      "Performs penetration tests to find and report security weaknesses in systems and applications.",
      "Reviews source code for security issues as part of the testing process.",
      "Part of a cybersecurity company building security products such as MUNIT.",
    ],
  },
  {
    title: "Fellow",
    organisation: "CyberGirls 3.0 Fellowship",
    period: "Completed",
    points: [
      "Completed an intensive cybersecurity training fellowship for young African women.",
      "Built hands-on foundations in security concepts and offensive security.",
    ],
  },
  {
    title: "Social Media Management",
    organisation: "Freelance",
    period: "Earlier",
    points: [
      "Managed social media presence and content, building a strong understanding of how information spreads online.",
      "Brings that perspective to security work, especially around what attackers can learn from public profiles.",
    ],
  },
];
