import { Geist, Jersey_25 } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { LanguageProvider } from "@/contexts/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jersey25 = Jersey_25({
  variable: "--font-jersey",
  subsets: ["latin"],
  weight: "400",
});

const BASE_URL = "https://www.blazejpawlaczyk.xyz";

export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Błażej Pawlaczyk — Web Developer",
    template: "%s | Błażej Pawlaczyk",
  },
  description:
    "Portfolio Błażeja Pawlaczyka — Web Developer z doświadczeniem w React, Next.js, Python i Django. Staże we Włoszech i Hiszpanii. Student Informatyki na Politechnice Poznańskiej.",
  keywords: [
    "web developer",
    "react",
    "next.js",
    "python",
    "django",
    "portfolio",
    "Błażej Pawlaczyk",
    "frontend",
    "fullstack",
  ],
  authors: [{ name: "Błażej Pawlaczyk", url: BASE_URL }],
  creator: "Błażej Pawlaczyk",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: BASE_URL,
    siteName: "Błażej Pawlaczyk — Web Developer",
    title: "Błażej Pawlaczyk — Web Developer",
    description:
      "Portfolio Błażeja Pawlaczyka — React, Next.js, Python, Django. Staże we Włoszech i Hiszpanii.",
    images: [
      {
        url: "/profile.png",
        width: 800,
        height: 800,
        alt: "Błażej Pawlaczyk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Błażej Pawlaczyk — Web Developer",
    description:
      "Portfolio Błażeja Pawlaczyka — React, Next.js, Python, Django.",
    images: ["/profile.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl" className={`${geistSans.variable} ${jersey25.variable} scroll-smooth`}>
      <body className="bg-black text-white font-sans min-h-screen">
        <LanguageProvider>
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
