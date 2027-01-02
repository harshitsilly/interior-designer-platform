import type { Metadata } from "next";
import "./globals.css";
import "./interior.css";

export const metadata: Metadata = {
  title: "Interior Designer Platform",
  description:
    "Role-based project execution platform for contractors, labor teams, and clients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="/interior-tokens.css" /></head>
      <body suppressHydrationWarning className="antialiased interior-app">
        {children}
      </body>
    </html>
  );
}
