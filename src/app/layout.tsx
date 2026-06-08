import type { Metadata } from "next";
import { Mukta, Yatra_One, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./globals.css";

const mukta = Mukta({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mukta",
  subsets: ["devanagari", "latin"],
});

const yatra = Yatra_One({
  weight: ["400"],
  variable: "--font-yatra",
  subsets: ["devanagari", "latin"],
});

const tiro = Tiro_Devanagari_Sanskrit({
  weight: ["400"],
  variable: "--font-tiro",
  subsets: ["devanagari"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Sumit & Prena — शुभ विवाह",
  description: "हार्दिक निमन्त्रणा · A Nepali Wedding Celebration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ne"
      className={`${mukta.variable} ${yatra.variable} ${tiro.variable} scroll-smooth`}
    >
      <body className="font-sans bg-background text-foreground antialiased selection:bg-crimson selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
