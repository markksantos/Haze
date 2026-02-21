import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Haze — Dim the Distractions on Mac",
  description:
    "Haze automatically dims your inactive monitors so you can focus on what matters. A lightweight macOS menu bar app for multi-monitor setups.",
  keywords: [
    "mac",
    "macos",
    "dim monitors",
    "focus",
    "multi-monitor",
    "menu bar app",
    "productivity",
  ],
  openGraph: {
    title: "Haze — Dim the Distractions on Mac",
    description:
      "Automatically dim inactive monitors. Focus on what matters.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
