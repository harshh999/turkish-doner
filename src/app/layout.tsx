import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Turkish Doner | Authentic Middle Eastern Flavours",
  description: "Experience authentic Turkish doner and Middle Eastern cuisine. Fresh ingredients, traditional recipes, and unforgettable flavors. Order online or visit us today!",
  keywords: ["Turkish Doner", "Shawarma", "Middle Eastern Food", "Authentic Cuisine", "Fast Food", "Indian Restaurant"],
  authors: [{ name: "Turkish Doner" }],
  openGraph: {
    title: "Turkish Doner | Authentic Middle Eastern Flavours",
    description: "Experience authentic Turkish doner and Middle Eastern cuisine with fresh ingredients and traditional recipes.",
    url: "https://turkishdoner.com",
    siteName: "Turkish Doner",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turkish Doner | Authentic Middle Eastern Flavours",
    description: "Experience authentic Turkish doner and Middle Eastern cuisine with fresh ingredients and traditional recipes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
