import type { Metadata } from "next";
import { Outfit, Secular_One } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const secularOne = Secular_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-secular-one",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Christiana Omole - UX/UI Designer",
  description:
    "I'm a product designer with 2 years experience, building interfaces for logistics, tourism, education, food, and consumer web applications.",
  authors: [{ name: "Christiana Omole" }],
  other: {
    designer: "Christiana Omole",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: [
    "Christiana Omole",
    "product designer",
    "UX designer",
    "UI designer",
    "digital product design",
  ],
  openGraph: {
    title: "Christiana Omole - UX/UI Designer",
    description:
      "I'm a product designer with 2 years experience, building interfaces for logistics, tourism, education, food, and consumer web applications.",
    type: "website",
    siteName: "Christiana Omole",
    images: [
      {
        url: "/assets/hero/portrait.png",
        width: 720,
        height: 975,
        alt: "Christiana Omole - UX/UI Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Christiana Omole - UX/UI Designer",
    description:
      "I'm a product designer with 2 years experience, building interfaces for logistics, tourism, education, food, and consumer web applications.",
    images: ["/assets/hero/portrait.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${secularOne.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-text">
        {children}
      </body>
    </html>
  );
}
