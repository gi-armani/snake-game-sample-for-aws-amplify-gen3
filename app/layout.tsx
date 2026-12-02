import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

// Free fonts close to the new AWS type system:
// display -> headlines and numbers, mono -> uppercase labels, text -> body copy.
const display = Inter_Tight({ subsets: ["latin"], weight: "500", variable: "--font-display" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono" });
const text = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-text" });

export const metadata: Metadata = {
  title: "Snake",
  description: "A simple snake game — AWS Amplify workshop starter",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
