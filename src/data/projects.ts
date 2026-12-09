import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Poultry Operations App",
    subtitle: "Digilog IPOC 2024 · Team “The Chicken Invaders”",
    badge: "Best Solution",
    description:
      "Built during the DAAD-sponsored Digilog challenge to solve real problems for Boris B Farms, working with teams from Leipzig University (Germany) and ENET'Com Sfax (Tunisia).",
    highlights: [
      "Data management for day-to-day farm records",
      "Poultry transport tracking and weighing",
      "Theft prevention and temperature regulation",
    ],
    tags: ["Django", "Figma", "Database Design", "Google Sheets"],
  },
  {
    title: "How a Hacker Sees You",
    subtitle: "Security awareness",
    description:
      "A look at what your social media reveals to an attacker, and simple steps to share less without disappearing online.",
    highlights: [
      "Explains how public posts feed social engineering",
      "Practical privacy tips for everyday users",
    ],
    tags: ["OSINT Awareness", "Social Engineering", "Privacy"],
  },
];
