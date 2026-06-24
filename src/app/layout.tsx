// SSR: Root layout — server component
import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EloyBrain — AI Learning Platform",
    template: "%s | EloyBrain",
  },
  description:
    "One Phase a Day. One Step Closer to Mastery. Structured day-wise AI learning with quiz-gated progress.",
  keywords: ["AI learning", "online education", "day-wise learning", "EloyBrain", "quiz-gated"],
  authors: [{ name: "NexroLab" }],
  openGraph: {
    title: "EloyBrain — AI Learning Platform",
    description: "One Phase a Day. One Step Closer to Mastery.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="bg-eb-900 text-slate-100 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
