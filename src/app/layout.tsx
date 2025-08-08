import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { LogoButton } from "@/components/layout/logo-button";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "MovieHub - Explore Your Favorite Movies & TV Shows",
  description: "Discover and explore a vast collection of movies and TV shows with MovieHub. Search, filter, and find your next favorite show or movie.",
  keywords: ["movies", "TV shows", "entertainment", "streaming", "catalogue"],
  authors: [{ name: "MovieHub Team" }],
  creator: "MovieHub",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://moviehub.example.com",
    title: "MovieHub - Explore Your Favorite Movies & TV Shows",
    description: "Discover and explore a vast collection of movies and TV shows with MovieHub.",
    siteName: "MovieHub",
  },
  twitter: {
    card: "summary_large_image",
    title: "MovieHub - Explore Your Favorite Movies & TV Shows",
    description: "Discover and explore a vast collection of movies and TV shows with MovieHub.",
    creator: "@moviehub",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9fafb" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#4f46e5" />
        <meta name="msapplication-TileColor" content="#4f46e5" />
      </head>
      <body className={`${inter.variable} font-sans antialiased min-h-full flex flex-col`}>
        <Providers>
          <div className="flex-1 flex flex-col">
            <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/80 backdrop-blur dark:border-gray-700 dark:bg-gray-900/80">
              <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center space-x-4">
                  <LogoButton />
                </div>
              </div>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="border-t border-gray-200 bg-white py-8 dark:border-gray-800 dark:bg-gray-900">
              <div className="container px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-between md:flex-row">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    © {new Date().getFullYear()} MovieHub. All rights reserved.
                  </p>
                  <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 md:mt-0">
                    Data provided by the OMDB API
                  </p>
                </div>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
