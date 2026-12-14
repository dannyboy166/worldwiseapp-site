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
  title: "WorldWise — Coming soon to Australian schools",
  description:
    "WorldWise is a new online learning platform for Australian schools, with syllabus-linked questions, hints, help lessons, read-aloud and learning games. Coming soon from SASCO Australia.",
  keywords: ["education", "learning", "schools", "syllabus", "quiz", "australia", "worldwise"],
  openGraph: {
    title: "WorldWise — Coming soon to Australian schools",
    description:
      "A new online learning platform for Australian schools. Coming soon.",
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
