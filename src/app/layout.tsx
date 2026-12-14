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
    "Online learning for Australian schools. Students practise, get help, and explore, while teachers see how every student is progressing. Coming soon from SASCO Australia.",
  keywords: ["education", "learning", "schools", "syllabus", "quiz", "australia", "worldwise"],
  openGraph: {
    title: "WorldWise — Coming soon to Australian schools",
    description:
      "Online learning for Australian schools. Students practise, get help, and explore, while teachers see how every student is progressing.",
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
