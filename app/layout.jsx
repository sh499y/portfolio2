import { Geist } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Portfolio",
  description: "Junior Web Developer Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl" className={`${geistSans.variable} scroll-smooth`}>
      <body className="bg-black text-white font-sans min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
