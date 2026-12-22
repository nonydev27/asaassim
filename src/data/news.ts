import type { NewsItem } from "@/types";

export type NewsSource = {
  name: string;
  url: string;
  category: NewsItem["category"];
};

// Feeds shown in the News carousel. Any RSS or Atom feed works here.
// (BleepingComputer, SecurityWeek and TechCrunch block server requests, so they
// are left out.)
export const newsSources: NewsSource[] = [
  { name: "The Hacker News", url: "https://feeds.feedburner.com/TheHackersNews", category: "Cybersecurity" },
  { name: "Krebs on Security", url: "https://krebsonsecurity.com/feed/", category: "Cybersecurity" },
  { name: "Dark Reading", url: "https://www.darkreading.com/rss.xml", category: "Cybersecurity" },
  { name: "The Record", url: "https://therecord.media/feed", category: "Cybersecurity" },
  { name: "WIRED Security", url: "https://www.wired.com/feed/category/security/latest/rss", category: "Cybersecurity" },
  { name: "Ars Technica", url: "https://feeds.arstechnica.com/arstechnica/technology-lab", category: "Tech" },
];
