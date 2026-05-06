"use client";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "../../components/sidebar";
import { usePathname } from "next/navigation";
import { AuthProvider } from "../../providers/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAuthPage =
    pathname?.startsWith("/login") || pathname?.startsWith("/register");

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-screen`}
    >
      <body className={isAuthPage ? "h-screen" : "h-screen flex"}>
        <AuthProvider>
          {!isAuthPage && <Sidebar />}
          <main className={isAuthPage ? "" : "flex-1 overflow-auto"}>
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
