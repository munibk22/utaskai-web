import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "uTaskAI — Everyday Tasks, Made Easier",
  description: "Add any everyday task and get the steps, supplies, timing and reminders you need to finish it.",
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

