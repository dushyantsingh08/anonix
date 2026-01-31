import type { Metadata } from "next";
import { Hanken_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "../components/providers";
import { type } from "os";

const hanken = Hanken_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "anonix",
  description: 
    "private, self-destructive chat rooms that disappear after 10 minutes",
  keywords: ["anonix", "chat", "rooms", "self-destructive", "private"],
  openGraph: {
    title: "anonix",
    description: 
      "private, self-destructive chat rooms that disappear after 10 minutes",
    type: "website",
    locale: "en",
    siteName: "anonix",
    url: "https://anonixchat.vercel.app/",
    images: [
      {
        url: "https://anonixchat.vercel.app/og.png",
        width: 1200,
        height: 630,
        alt: "anonix",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${hanken.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
