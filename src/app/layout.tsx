import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from '@/components/Navbar';
import { FavoritesProvider } from '@/context/FavoritesContext';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wanderlust Explorer",
  description: "Discover and save unique travel experiences around the world",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <FavoritesProvider>
          {/* Navbar usa usePathname(), que en rutas como /experiences/[id] necesita <Suspense> */}
          <Suspense fallback={<div className="h-[53px] border-b" />}>
            <Navbar />
          </Suspense>
          <main className="mx-auto w-full max-w-6xl px-4 py-8">{children}</main>
        </FavoritesProvider>
      </body>
    </html>
  );
}
