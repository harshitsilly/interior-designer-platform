import type { Metadata } from "next";
import "./globals.css";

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
      <body suppressHydrationWarning className="antialiased">
        {children}
      </body>
    </html>
  );
}
