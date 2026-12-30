import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Track } from "@/components/Track";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
  title: "Alexander Gouyet | AI Growth Engineer",
  description:
    "AI Growth Engineer at Texas Sports Academy in Austin. I build AI tools for schools, and robots, films and apps on the side.",
  openGraph: {
    title: "Alexander Gouyet",
    description:
      "AI Growth Engineer at Texas Sports Academy in Austin. I build AI tools for schools, and robots, films and apps on the side.",
    url: "https://alexandergouyet.com",
    siteName: "Alexander Gouyet",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative">
        {children}
        <Track />
      </body>
    </html>
  );
}
