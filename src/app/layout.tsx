import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://worldwiseapp.com.au"),
  title: "WorldWise — Online learning for Australian schools",
  description:
    "WorldWise is an online learning platform for schools: syllabus-linked questions with hints, help lessons, read-aloud and learning games. A product of SASCO Australia.",
  keywords: ["education", "learning", "schools", "syllabus", "quiz", "australia", "worldwise"],
  openGraph: {
    title: "WorldWise — Online learning for Australian schools",
    description:
      "Syllabus-linked questions with hints, help lessons, read-aloud and learning games.",
    siteName: "WorldWise App",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fredoka.className}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
