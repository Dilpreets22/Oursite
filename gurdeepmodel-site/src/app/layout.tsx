import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "GURDEEPMODEL - Architectural Excellence",
  description: "Explore Architectural Excellence with Us. GURDEEPMODEL offers top-tier architectural, interior, and exterior design services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable}`} suppressHydrationWarning>
      <body style={{ fontFamily: "var(--font-outfit)" }} suppressHydrationWarning>{children}</body>
    </html>
  );
}
