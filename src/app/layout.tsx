import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "WorldWise App — Coming Soon",
  description:
    "WorldWise App — providing information and education through entertainment. Coming soon!",
  keywords: ["education", "learning", "quiz", "kids", "australia", "worldwise"],
  openGraph: {
    title: "WorldWise App — Coming Soon",
    description:
      "Providing information and education through entertainment. Coming soon!",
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
