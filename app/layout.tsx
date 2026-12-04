import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrepPilot AI — Turn Past Papers into a Personal Tutor",
  description:
    "Take a short quiz, find your weak topics, and get a day-by-day revision plan. Built for O/A Level and board-exam students. Works offline, no account, no API key needed.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
