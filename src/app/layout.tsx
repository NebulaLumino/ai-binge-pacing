import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Binge Pacing Analyzer",
  description: "Analyze and optimize streaming episode pacing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
