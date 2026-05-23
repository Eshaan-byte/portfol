import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://shubhampandey.dev"
  ),
  title: {
    default: "Shubham Pandey — Web Developer Portfolio",
    template: "%s | Shubham Pandey",
  },
  description:
    "MERN stack web developer building scalable, responsive web applications with React, Node.js, MongoDB, and modern frontend technologies.",
  keywords: [
    "web developer",
    "MERN stack",
    "React",
    "Node.js",
    "full stack developer",
    "frontend developer",
    "portfolio",
    "Shubham Pandey",
  ],
  authors: [{ name: "Shubham Pandey" }],
  creator: "Shubham Pandey",
  icons: {
    icon: "/profile.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Shubham Pandey Portfolio",
    title: "Shubham Pandey — Web Developer Portfolio",
    description:
      "MERN stack web developer building scalable, responsive web applications with React, Node.js, MongoDB, and modern frontend technologies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham Pandey — Web Developer Portfolio",
    description:
      "MERN stack web developer building scalable, responsive web applications.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
