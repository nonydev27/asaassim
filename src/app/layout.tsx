import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: `${profile.name} is a ${profile.role.toLowerCase()} in ${profile.location}, focused on offensive security and secure code review.`,
  keywords: [
    "Elizabeth Asaassim",
    "Penetration Tester",
    "Offensive Security",
    "Cybersecurity Ghana",
    "WiCyS",
    "CyberGirls",
  ],
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.intro,
    type: "website",
    images: [{ url: profile.photos.portrait.src, alt: profile.name }],
  },
};

export const viewport: Viewport = {
  themeColor: "#070b0f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
