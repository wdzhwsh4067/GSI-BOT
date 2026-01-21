import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GSI-BOT - Green Stormwater Infrastructure Assistant",
  description: "AI-powered maintenance assistant for Green Stormwater Infrastructure",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
